import https from 'https';

const testUrls = [
  { id: 'prod_9_a', title: 'Canvas A', url: 'https://images.unsplash.com/photo-1605289355680-75fb41239154?auto=format&fit=crop&w=800&q=80' },
  { id: 'prod_9_b', title: 'Canvas B', url: 'https://images.unsplash.com/photo-1596700680650-779836de2fec?auto=format&fit=crop&w=800&q=80' },
  { id: 'prod_9_c', title: 'Canvas C', url: 'https://images.unsplash.com/photo-1582552938352-4114b0b1bc6b?auto=format&fit=crop&w=800&q=80' }
];

testUrls.forEach(item => {
  const req = https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
    console.log(`${item.id} (${item.title}): Status ${res.statusCode}`);
  });
  req.on('error', err => console.log(`${item.id} ERROR:`, err.message));
});
