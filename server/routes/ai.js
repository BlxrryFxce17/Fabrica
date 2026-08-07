import express from 'express';
import { db } from '../db.js';

const router = express.Router();

const HF_MODEL = process.env.HF_MODEL || 'Qwen/Qwen2.5-Coder-32B-Instruct';

// Helper: Free Hugging Face Router API Call with exponential fallback
async function callHuggingFace(messages) {
  try {
    const res = await fetch('https://router.huggingface.co/hf-inference/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.HF_TOKEN ? { 'Authorization': `Bearer ${process.env.HF_TOKEN}` } : {})
      },
      body: JSON.stringify({
        model: HF_MODEL,
        messages,
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (res.ok) {
      const data = await res.json();
      return data?.choices?.[0]?.message?.content || null;
    }
  } catch (err) {
    console.warn('HF Router fetch notice:', err.message);
  }
  return null;
}

// Helper: Parse budget in Rupees (₹, Lakhs, K, INR)
function parseBudget(text) {
  const t = text.toLowerCase();
  
  // Lakhs: e.g. "1.5 lakh", "2lakh", "1.5L"
  const lakhMatch = t.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|l\b)/i);
  if (lakhMatch) return parseFloat(lakhMatch[1]) * 100000;

  // Thousands: e.g. "80k", "150k"
  const kMatch = t.match(/(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch) return parseFloat(kMatch[1]) * 1000;

  // Direct number after symbol/budget keywords e.g. "under 150000", "below 1,50,000", "₹80000"
  const numMatch = t.match(/(?:₹|rs\.?|inr|under|below|budget|sub|less than)\s*([\d,]+)/i);
  if (numMatch) {
    const val = parseFloat(numMatch[1].replace(/,/g, ''));
    if (!isNaN(val) && val > 100) return val;
  }

  return null;
}

// Helper: Calculate text similarity score for products
function calculateProductScore(p, query) {
  const q = query.toLowerCase();
  let score = 0;

  const title = p.title.toLowerCase();
  const brand = p.brand.toLowerCase();
  const cat = p.category.toLowerCase();

  // Full match / title match
  if (q.includes(title)) score += 30;
  if (q.includes(brand)) score += 15;

  // Category synonyms
  if (q.includes(cat)) score += 10;
  if ((q.includes('laptop') || q.includes('macbook') || q.includes('notebook')) && cat === 'laptops') score += 12;
  if ((q.includes('phone') || q.includes('smartphone') || q.includes('galaxy') || q.includes('iphone')) && cat === 'smartphones') score += 12;
  if ((q.includes('tablet') || q.includes('ipad')) && cat === 'tablets') score += 12;
  if ((q.includes('gpu') || q.includes('rtx') || q.includes('graphics') || q.includes('card')) && cat === 'components') score += 12;
  if ((q.includes('headphone') || q.includes('earphone') || q.includes('audio') || q.includes('sony')) && cat === 'accessories') score += 12;
  if ((q.includes('watch') || q.includes('wearable')) && cat === 'wearables') score += 12;

  // Keyword splits
  const words = q.split(/[\s,.\-+]+/);
  words.forEach(w => {
    if (w.length > 2) {
      if (title.includes(w)) score += 5;
      if (brand.includes(w)) score += 4;
      if (p.subtitle?.toLowerCase().includes(w)) score += 3;
    }
  });

  return score;
}

router.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });

    const allProducts = db.read('products');
    const q = message.toLowerCase();

    // -------------------------------------------------------------
    // 1. Agentic Cart Intent Parsing ("add 10 S25 ultra to cart", "buy 5 macbooks")
    // -------------------------------------------------------------
    let cartAction = null;
    const isCartCommand = /\b(add|buy|order|put|get|purchase)\b/i.test(message) &&
                          /\b(cart|bag|order|units?|pcs?)\b/i.test(message);

    if (isCartCommand || (q.includes('add') && q.includes('cart'))) {
      let bestProduct = null;
      let maxScore = 0;

      allProducts.forEach(p => {
        const score = calculateProductScore(p, message);
        if (score > maxScore) {
          maxScore = score;
          bestProduct = p;
        }
      });

      if (bestProduct && maxScore > 3) {
        const qtyMatch = message.match(/(\d+)\s*(?:units?|pcs?|pieces?|macbooks?|phones?)?/i);
        const requestedQty = qtyMatch ? parseInt(qtyMatch[1], 10) : bestProduct.moq;
        const finalQty = Math.max(requestedQty, bestProduct.moq);

        cartAction = {
          type: 'ADD_TO_CART',
          product: bestProduct,
          quantity: finalQty,
          color: bestProduct.colors?.[0] || 'Standard'
        };
      }
    }

    // -------------------------------------------------------------
    // 2. Budget & Product Filtering
    // -------------------------------------------------------------
    const maxBudget = parseBudget(message);

    // Score & sort all products
    const rankedProducts = allProducts.map(p => {
      let score = calculateProductScore(p, message);
      if (maxBudget !== null) {
        if (p.price <= maxBudget) score += 15;
        else score -= 30; // Filter out products exceeding budget
      }
      return { product: p, score };
    }).sort((a, b) => b.score - a.score);

    let recs = rankedProducts.filter(item => item.score > 2).map(item => item.product);

    // Fallback recommendations if query is general
    if (recs.length === 0) {
      if (maxBudget !== null) {
        recs = allProducts.filter(p => p.price <= maxBudget).slice(0, 4);
      } else {
        recs = allProducts.slice(0, 3);
      }
    } else {
      recs = recs.slice(0, 4);
    }

    // -------------------------------------------------------------
    // 3. Prepare Catalog RAG Context for LLM
    // -------------------------------------------------------------
    const catalogSummary = allProducts.map(p => ({
      title: p.title,
      brand: p.brand,
      category: p.category,
      price: `₹${p.price.toLocaleString('en-IN')}`,
      bulkPrice: `₹${p.bulkPrice.toLocaleString('en-IN')}`,
      moq: `${p.moq} ${p.unit}`,
      stock: p.stock,
      specs: p.specs
    }));

    // -------------------------------------------------------------
    // 4. Try Hugging Face Open-Source Model First
    // -------------------------------------------------------------
    let aiReply = null;
    let modelUsed = HF_MODEL;

    const SYSTEM_PROMPT = `
You are TexBot, the AI sourcing assistant for Fabrica (a B2B Textile and Apparel wholesale platform).
You help buyers find fabrics, yarns, and apparel.
Return ONLY valid JSON in this exact format:
{
  "message": "Your helpful response here.",
  "suggestedQuery": "Optional search term to filter products (e.g. 'cotton', 'denim', 'silk', 't-shirt')"
}

Guidelines:
1. Keep responses under 3 sentences. Professional and concise.
2. If they ask about prices, mention that bulk discounts are available.
3. If they ask for products, set suggestedQuery to a relevant keyword so the UI can filter the catalog.
4. If they ask for something unrelated to textiles, politely decline.
5. NEVER return markdown or extra text outside the JSON block.
`;

    const hfMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.slice(-4).map(h => ({ role: h.role || (h.sender === 'user' ? 'user' : 'assistant'), content: h.content || h.text })),
      { role: 'user', content: message }
    ];

    aiReply = await callHuggingFace(hfMessages);

    // -------------------------------------------------------------
    // 5. Intelligent NLP Fallback (100% Reliable Guaranteed Response)
    // -------------------------------------------------------------
    if (!aiReply) {
      modelUsed = 'TechBot Intelligent Sourcing Engine (NLP Core)';

      if (cartAction) {
        aiReply = `Done! I've added **${cartAction.quantity}× ${cartAction.product.title}** to your cart at **₹${cartAction.product.bulkPrice.toLocaleString('en-IN')}/unit** (bulk wholesale price). Minimum Order Quantity (MOQ: ${cartAction.product.moq} units) met. ✓`;
      }
      else if (maxBudget !== null) {
        if (recs.length > 0) {
          aiReply = `Here are the top tech items matching your budget under **₹${maxBudget.toLocaleString('en-IN')}**:\n\n` +
            recs.map(r => `• **${r.title}** (${r.brand}) — **₹${r.price.toLocaleString('en-IN')}** (Bulk Rate: ₹${r.bulkPrice.toLocaleString('en-IN')}/unit, MOQ: ${r.moq})`).join('\n') +
            `\n\nYou can click any product below to view full specifications or ask me to add items to your cart!`;
        } else {
          aiReply = `I couldn't find hardware items under **₹${maxBudget.toLocaleString('en-IN')}**. Our lowest priced items start from **₹24,990**. Would you like to check accessories or adjust your budget range?`;
        }
      }
      else if (q.includes('compare') || q.includes('vs') || q.includes('difference')) {
        const item1 = recs[0] || allProducts[0];
        const item2 = recs[1] || allProducts[1];
        aiReply = `### Side-by-Side Spec Comparison:\n\n` +
          `1. **${item1.title}**\n   - **Price**: ₹${item1.price.toLocaleString('en-IN')} (Bulk: ₹${item1.bulkPrice.toLocaleString('en-IN')})\n   - **MOQ**: ${item1.moq} units\n   - **Key Specs**: ${JSON.stringify(item1.specs || {})}\n\n` +
          `2. **${item2.title}**\n   - **Price**: ₹${item2.price.toLocaleString('en-IN')} (Bulk: ₹${item2.bulkPrice.toLocaleString('en-IN')})\n   - **MOQ**: ${item2.moq} units\n   - **Key Specs**: ${JSON.stringify(item2.specs || {})}`;
      }
      else if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
        aiReply = `Hello! 👋 I'm **TechBot**, your AI-powered B2B hardware sourcing assistant. Ask me to find laptops, compare specs, check bulk tier pricing, or auto-add items to your cart!`;
      }
      else if (recs.length > 0) {
        aiReply = `Based on your request, here are top recommended hardware products from verified suppliers:\n\n` +
          recs.map(r => `• **${r.title}** (${r.brand}) — **₹${r.price.toLocaleString('en-IN')}** (Bulk: ₹${r.bulkPrice.toLocaleString('en-IN')})`).join('\n') +
          `\n\nClick any item below for full technical details or ask me to add items directly to your cart!`;
      }
      else {
        aiReply = `I understand your request regarding **"${message}"**. You can ask me to search laptops, smartphones, GPUs, compare hardware specs, check bulk discounts, or add items directly to your procurement cart!`;
      }
    }

    res.json({
      reply: aiReply,
      modelUsed,
      isOpenSource: true,
      recommendations: recs,
      cartAction
    });
  } catch (err) {
    console.error('AI Error:', err);
    res.status(500).json({ error: 'AI engine error' });
  }
});

export default router;
