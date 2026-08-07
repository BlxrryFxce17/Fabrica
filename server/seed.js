import { db } from './db.js';

export const seedData = () => {
  // 1. Initial Users
  const initialUsers = [
    {
      id: 'sup_globaltex',
      name: 'Priya Sharma',
      email: 'supplier@globaltex.com',
      password: 'password123',
      role: 'supplier',
      businessName: 'Global Textiles Ltd',
      businessType: 'Premium Fabric Manufacturer',
      contact: '+91 98765 11223',
      address: 'Surat Textile Park, GJ, India',
      categories: ['Fabrics', 'Yarns'],
      certifications: ['GOTS Certified', 'ISO 9001'],
      minOrderQuantity: 50
    },
    {
      id: 'sup_fashionretail',
      name: 'James Morrison',
      email: 'supplier@fashionretail.com',
      password: 'password123',
      role: 'supplier',
      businessName: 'FashionRetail Co.',
      businessType: 'Apparel Wholesaler',
      contact: '+91 98765 43210',
      address: 'Tiruppur Apparel Hub, TN, India',
      categories: ['Men\'s Wear', 'Women\'s Wear', 'Uniforms'],
      certifications: ['Fair Trade Certified', 'Oeko-Tex Standard 100'],
      minOrderQuantity: 100
    },
    {
      id: 'buyer_retailhub',
      name: 'Alex Chen',
      email: 'buyer@retailhub.com',
      password: 'password123',
      role: 'buyer',
      businessName: 'Urban Styles Boutique',
      businessType: 'Clothing Retail Chain',
      industry: 'Fashion Retail',
      preferredCategories: ['Men\'s Wear', 'Women\'s Wear', 'Accessories'],
      typicalQuantity: '100 - 500 units per order',
      budgetRange: '₹500 - ₹5,000 / unit'
    },
    {
      id: 'admin_sys',
      name: 'System Admin',
      email: 'admin@Fabrica.com',
      password: 'adminpassword',
      role: 'admin',
      businessName: 'Fabrica Platform'
    }
  ];

  // 2. Initial Textile Products (Prices in Indian Rupees ₹)
  const initialProducts = [
    {
        "id": "prod_1",
        "title": "Premium Organic Cotton Roll",
        "subtitle": "100% GOTS Certified Organic Cotton",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 150,
        "bulkPrice": 120,
        "moq": 100,
        "stock": 5000,
        "unit": "meters",
        "description": "High-quality organic cotton fabric roll, GOTS certified. Ideal for breathable apparel and premium bedding.",
        "images": [
            "/images/aftab-haider-ueyd8R3Gmqo-unsplash.jpg"
        ],
        "colors": [
            "Natural White",
            "Beige",
            "Navy Blue"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.8,
        "reviews": 1240,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Organic Cotton",
            "GSM": "180 GSM",
            "Weave": "Percale",
            "Certification": "GOTS"
        }
    },
    {
        "id": "prod_2",
        "title": "Heavyweight Selvedge Denim",
        "subtitle": "14oz Raw Indigo Selvedge Fabric",
        "category": "Fabrics",
        "brand": "IndigoMills",
        "price": 650,
        "bulkPrice": 580,
        "moq": 50,
        "stock": 1200,
        "unit": "meters",
        "description": "Durable 14oz raw selvedge denim woven on shuttle looms. Perfect for premium jeans and jackets.",
        "images": [
            "/images/ali-saadat-ikLELWYbyxk-unsplash.jpg"
        ],
        "colors": [
            "Raw Indigo",
            "Stonewash",
            "Black"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 850,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "Weight": "14oz",
            "Weave": "Twill Selvedge",
            "Origin": "Japan"
        }
    },
    {
        "id": "prod_3",
        "title": "European Flax Linen Roll",
        "subtitle": "Pure Premium Linen for Summer Apparel",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 320,
        "bulkPrice": 275,
        "moq": 100,
        "stock": 3500,
        "unit": "meters",
        "description": "Premium European flax linen, breathable and naturally antimicrobial. Perfect for premium summer collections.",
        "images": [
            "/images/alora-griffiths-KKZmUQjTO2E-unsplash.jpg"
        ],
        "colors": [
            "Natural",
            "Olive Green",
            "Sky Blue",
            "Rust"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.8,
        "reviews": 650,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "100% Linen",
            "GSM": "160 GSM",
            "Weave": "Plain Weave",
            "Origin": "Belgium"
        }
    },
    {
        "id": "prod_4",
        "title": "Luxury Cotton Velvet Fabric",
        "subtitle": "Plush Velvet for Fashion & Upholstery",
        "category": "Fabrics",
        "brand": "VelvetTouch",
        "price": 550,
        "bulkPrice": 480,
        "moq": 40,
        "stock": 1200,
        "unit": "meters",
        "description": "Luxurious cotton velvet with rich pile and elegant drape. Excellent for evening wear and premium home decor.",
        "images": [
            "/images/annie-spratt-im8y4BO2hso-unsplash.jpg"
        ],
        "colors": [
            "Emerald Green",
            "Burgundy",
            "Midnight Blue",
            "Black"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 890,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "80% Cotton, 20% Polyester",
            "GSM": "320 GSM",
            "Pile Height": "2mm",
            "Finish": "Crushed"
        }
    },
    {
        "id": "prod_5",
        "title": "Activewear Spandex Blend",
        "subtitle": "4-Way Stretch Performance Fabric",
        "category": "Fabrics",
        "brand": "ActiveFit",
        "price": 420,
        "bulkPrice": 380,
        "moq": 100,
        "stock": 2000,
        "unit": "meters",
        "description": "High-performance moisture-wicking blend for activewear and athleisure. Excellent stretch and recovery.",
        "images": [
            "/images/annie-spratt-xTaOPMa6wAE-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Neon Green",
            "Royal Blue",
            "Coral"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.8,
        "reviews": 950,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "88% Polyester, 12% Spandex",
            "GSM": "250 GSM",
            "Stretch": "4-way",
            "Moisture Wicking": "Yes"
        }
    },
    {
        "id": "prod_6",
        "title": "Printed Floral Georgette",
        "subtitle": "Lightweight Floral Print for Dresses",
        "category": "Fabrics",
        "brand": "PrintCraft",
        "price": 280,
        "bulkPrice": 240,
        "moq": 80,
        "stock": 2800,
        "unit": "meters",
        "description": "Soft and flowy georgette with vibrant digital floral prints. Ideal for drapes, kurtis and summer dresses.",
        "images": [
            "/images/anya-chernykh-huX8hfbrEh4-unsplash.jpg"
        ],
        "colors": [
            "Blush & White",
            "Sage & Cream",
            "Navy & Gold"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.6,
        "reviews": 720,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Georgette",
            "GSM": "70 GSM",
            "Print": "Digital Floral",
            "Width": "44 inches"
        }
    },
    {
        "id": "prod_7",
        "title": "Wool Tweed Coating Fabric",
        "subtitle": "Classic Harris Tweed Style Coating",
        "category": "Fabrics",
        "brand": "WoolHouse",
        "price": 890,
        "bulkPrice": 780,
        "moq": 30,
        "stock": 600,
        "unit": "meters",
        "description": "Heavy-weight wool tweed with herringbone texture. Perfect for structured coats, blazers, and jackets.",
        "images": [
            "/images/bernd-dittrich-fAgfKFooz1A-unsplash.jpg"
        ],
        "colors": [
            "Brown Herringbone",
            "Grey Melange",
            "Camel"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.9,
        "reviews": 340,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "80% Wool, 20% Nylon",
            "GSM": "420 GSM",
            "Weave": "Herringbone",
            "Origin": "UK"
        }
    },
    {
        "id": "prod_8",
        "title": "Satin Bridal Fabric",
        "subtitle": "Heavy Duchess Satin for Bridal Wear",
        "category": "Fabrics",
        "brand": "SilkRoute",
        "price": 780,
        "bulkPrice": 680,
        "moq": 20,
        "stock": 800,
        "unit": "meters",
        "description": "Opulent duchess satin with a lustrous sheen. The go-to fabric for wedding gowns, evening wear, and couture.",
        "images": [
            "/images/caio-coelho-QRN47la37gw-unsplash.jpg"
        ],
        "colors": [
            "Ivory",
            "Champagne",
            "White",
            "Blush Pink"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.9,
        "reviews": 610,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Polyester",
            "GSM": "280 GSM",
            "Sheen": "High Lustre",
            "Width": "60 inches"
        }
    },
    {
        "id": "prod_9",
        "title": "Chambray Shirting Fabric",
        "subtitle": "Lightweight Plain Weave Cotton",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 190,
        "bulkPrice": 160,
        "moq": 150,
        "stock": 4200,
        "unit": "meters",
        "description": "Classic chambray with the look of denim but the feel of cotton. Ideal for lightweight shirts and summer wear.",
        "images": [
            "/images/caroline-badran-c7oXxJncV6o-unsplash.jpg"
        ],
        "colors": [
            "Light Blue",
            "White",
            "Soft Pink"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.5,
        "reviews": 480,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "GSM": "120 GSM",
            "Weave": "Plain",
            "Width": "44 inches"
        }
    },
    {
        "id": "prod_10",
        "title": "Technical Ripstop Nylon",
        "subtitle": "Military-grade Ripstop for Outerwear",
        "category": "Fabrics",
        "brand": "TechTex",
        "price": 360,
        "bulkPrice": 310,
        "moq": 100,
        "stock": 2500,
        "unit": "meters",
        "description": "Ultra-durable ripstop nylon with DWR coating. Used in outdoor gear, tactical wear, and windbreakers.",
        "images": [
            "/images/caroline-badran-TSLsTJOd8r0-unsplash.jpg"
        ],
        "colors": [
            "Olive",
            "Black",
            "Coyote Brown",
            "Ranger Green"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 390,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Nylon",
            "GSM": "70 GSM",
            "Coating": "DWR",
            "Tear Strength": "High"
        }
    },
    {
        "id": "prod_11",
        "title": "Raw Silk Yarn Bundles",
        "subtitle": "Grade A Mulberry Silk Yarn",
        "category": "Yarns",
        "brand": "SilkRoute",
        "price": 4500,
        "bulkPrice": 3900,
        "moq": 10,
        "stock": 200,
        "unit": "kg",
        "description": "Lustrous mulberry silk yarn for luxury weaving and high-end fashion garments.",
        "images": [
            "/images/cosmin-ursea-vOFQ7q7Kky8-unsplash.jpg"
        ],
        "colors": [
            "Gold",
            "Ivory",
            "Crimson",
            "Peacock Blue"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.9,
        "reviews": 432,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Mulberry Silk",
            "Denier": "20/22D",
            "Type": "Raw Spun",
            "Origin": "India"
        }
    },
    {
        "id": "prod_12",
        "title": "Recycled Polyester Spun Yarn",
        "subtitle": "GRS Certified rPET Yarn",
        "category": "Yarns",
        "brand": "EcoThread",
        "price": 180,
        "bulkPrice": 150,
        "moq": 50,
        "stock": 5000,
        "unit": "kg",
        "description": "Sustainable spun yarn from 100% post-consumer recycled plastic bottles. Ideal for eco-friendly activewear.",
        "images": [
            "/images/divazus-fabric-store-i9Yetu3Q5IA-unsplash.jpg"
        ],
        "colors": [
            "Optic White",
            "Black",
            "Heather Grey"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.9,
        "reviews": 1205,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% rPET",
            "Count": "30s/1",
            "Type": "Ring Spun",
            "Certification": "GRS"
        }
    },
    {
        "id": "prod_13",
        "title": "Merino Wool Yarn",
        "subtitle": "Extra Fine 18.5 Micron Merino",
        "category": "Yarns",
        "brand": "WoolHouse",
        "price": 3200,
        "bulkPrice": 2800,
        "moq": 20,
        "stock": 400,
        "unit": "kg",
        "description": "Ultra-soft extra fine merino wool ideal for premium knitwear, socks and base layers. Mulesing-free.",
        "images": [
            "/images/dylann-hendricks-VgEaUEyKUpk-unsplash.jpg"
        ],
        "colors": [
            "Oatmeal",
            "Steel Blue",
            "Forest Green",
            "Rose"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.8,
        "reviews": 560,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Merino Wool",
            "Micron": "18.5µm",
            "Twist": "2-ply",
            "Certification": "ZQ Certified"
        }
    },
    {
        "id": "prod_14",
        "title": "Cotton Ring Spun Yarn",
        "subtitle": "Combed & Carded 40s Count",
        "category": "Yarns",
        "brand": "EcoWeave",
        "price": 120,
        "bulkPrice": 95,
        "moq": 100,
        "stock": 10000,
        "unit": "kg",
        "description": "Premium combed cotton ring spun yarn for jersey knitting, weaving and crochet. Consistent and soft.",
        "images": [
            "/images/ekaterina-grosheva-la2P2D6PPyA-unsplash.jpg"
        ],
        "colors": [
            "Ecru",
            "White",
            "Black",
            "Red"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 890,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "Count": "40s",
            "Type": "Combed Ring Spun",
            "Twist": "S-Twist"
        }
    },
    {
        "id": "prod_15",
        "title": "Cashmere Blend Yarn",
        "subtitle": "Luxury Cashmere & Silk Blend",
        "category": "Yarns",
        "brand": "SilkRoute",
        "price": 8500,
        "bulkPrice": 7200,
        "moq": 5,
        "stock": 100,
        "unit": "kg",
        "description": "Exquisitely soft cashmere-silk blend yarn for couture knitwear. A premium product for luxury brands.",
        "images": [
            "/images/ekaterina-grosheva-wcdHwuFJfn4-unsplash.jpg"
        ],
        "colors": [
            "Ivory",
            "Camel",
            "Powder Blue",
            "Mink"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 5,
        "reviews": 210,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "70% Cashmere, 30% Silk",
            "Ply": "2-ply",
            "Origin": "Mongolia/India",
            "Grade": "Grade A"
        }
    },
    {
        "id": "prod_16",
        "title": "Bulk Blank T-Shirts (Crewneck)",
        "subtitle": "Premium Bio-washed Cotton Blanks",
        "category": "Men's Wear",
        "brand": "BlankStitch",
        "price": 350,
        "bulkPrice": 280,
        "moq": 200,
        "stock": 10000,
        "unit": "pieces",
        "description": "Wholesale blank t-shirts for printing and merchandising. Bio-washed for extra softness.",
        "images": [
            "/images/engin-akyurt-iwBPEw_Oq5k-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Black",
            "Heather Grey",
            "Navy",
            "Forest Green"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 2150,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "GSM": "210 GSM",
            "Fit": "Regular",
            "Neck": "Crew"
        }
    },
    {
        "id": "prod_17",
        "title": "Bulk Plain Hoodies",
        "subtitle": "Heavyweight Fleece-Lined Blanks",
        "category": "Men's Wear",
        "brand": "BlankStitch",
        "price": 850,
        "bulkPrice": 700,
        "moq": 100,
        "stock": 5000,
        "unit": "pieces",
        "description": "Heavyweight fleece-lined hoodies with kangaroo pockets. Excellent for custom streetwear brands.",
        "images": [
            "/images/eric-muhr-EA0ppY9SZkA-unsplash (1).jpg"
        ],
        "colors": [
            "Heather Grey",
            "Black",
            "Sand",
            "Burgundy"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 1840,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "80% Cotton, 20% Polyester",
            "GSM": "350 GSM",
            "Fit": "Oversized",
            "Pocket": "Kangaroo"
        }
    },
    {
        "id": "prod_18",
        "title": "Oxford Button-Down Shirts",
        "subtitle": "Classic Oxford Cloth Business Shirts",
        "category": "Men's Wear",
        "brand": "ProSuits",
        "price": 650,
        "bulkPrice": 520,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Timeless oxford button-down shirts in premium fabric. Ideal for corporate workwear and retail brands.",
        "images": [
            "/images/eric-muhr-EA0ppY9SZkA-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Light Blue",
            "Pink",
            "Ecru"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 780,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "GSM": "130 GSM",
            "Collar": "Button-Down",
            "Fit": "Slim Fit"
        }
    },
    {
        "id": "prod_19",
        "title": "Slim-Fit Chino Trousers",
        "subtitle": "Stretch Twill Chinos for Retail",
        "category": "Men's Wear",
        "brand": "UrbanThread",
        "price": 890,
        "bulkPrice": 720,
        "moq": 50,
        "stock": 2000,
        "unit": "pieces",
        "description": "Smart-casual stretch chinos with 4-way flex. Perfect for fashion retail or uniform programs.",
        "images": [
            "/images/faith-yarn-Wr0TpKqf26s-unsplash.jpg"
        ],
        "colors": [
            "Khaki",
            "Navy",
            "Olive",
            "Stone"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 620,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "97% Cotton, 3% Elastane",
            "GSM": "220 GSM",
            "Fit": "Slim",
            "Rise": "Mid-Rise"
        }
    },
    {
        "id": "prod_20",
        "title": "Denim Jeans - 5 Pocket",
        "subtitle": "Classic Indigo Denim Jeans",
        "category": "Men's Wear",
        "brand": "IndigoMills",
        "price": 1100,
        "bulkPrice": 880,
        "moq": 60,
        "stock": 4000,
        "unit": "pieces",
        "description": "Classic 5-pocket denim jeans in stretch indigo. Available in multiple washes for fashion retailers.",
        "images": [
            "/images/haryo-setyadi-acn5ERAeSb4-unsplash.jpg"
        ],
        "colors": [
            "Mid Indigo",
            "Dark Wash",
            "Light Wash",
            "Black"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 1450,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "99% Cotton, 1% Elastane",
            "Weight": "11oz",
            "Fit": "Straight",
            "Pockets": "5"
        }
    },
    {
        "id": "prod_21",
        "title": "Corporate Uniform Blazer",
        "subtitle": "Wrinkle-resistant Poly-Viscose Blazer",
        "category": "Men's Wear",
        "brand": "ProSuits",
        "price": 2400,
        "bulkPrice": 1950,
        "moq": 20,
        "stock": 800,
        "unit": "pieces",
        "description": "Professional blazers designed for corporate and hospitality uniforms. Wrinkle-resistant and durable.",
        "images": [
            "/images/jason-leung-DmD8HVOjy4c-unsplash.jpg"
        ],
        "colors": [
            "Charcoal Grey",
            "Navy Blue",
            "Black"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 320,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "65% Polyester, 35% Viscose",
            "Lining": "100% Polyester",
            "Fit": "Slim",
            "Care": "Dry Clean"
        }
    },
    {
        "id": "prod_22",
        "title": "Polo Shirts (Pique Knit)",
        "subtitle": "Premium Pique Cotton Polos",
        "category": "Men's Wear",
        "brand": "BlankStitch",
        "price": 480,
        "bulkPrice": 380,
        "moq": 150,
        "stock": 8000,
        "unit": "pieces",
        "description": "Classic pique polo shirts in premium cotton. Ideal for corporate gifting, uniform programs and retail.",
        "images": [
            "/images/jason-leung-EtOMMg1nSR8-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Black",
            "Navy",
            "Bottle Green",
            "Red"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 1100,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton Pique",
            "GSM": "220 GSM",
            "Collar": "Polo",
            "Buttons": "2-button placket"
        }
    },
    {
        "id": "prod_23",
        "title": "Athletic Jogger Pants",
        "subtitle": "French Terry Loop-back Joggers",
        "category": "Men's Wear",
        "brand": "ActiveFit",
        "price": 720,
        "bulkPrice": 590,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Comfortable French terry joggers with ribbed cuffs and elastic waistband. Perfect for athleisure.",
        "images": [
            "/images/jatin-gajjar-vtpIy3Rd1E4-unsplash.jpg"
        ],
        "colors": [
            "Heather Grey",
            "Black",
            "Navy",
            "Olive"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 920,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "80% Cotton, 20% Polyester",
            "GSM": "280 GSM",
            "Waist": "Elastic + Drawstring",
            "Cuff": "Ribbed"
        }
    },
    {
        "id": "prod_24",
        "title": "Premium Silk Chiffon",
        "subtitle": "Lightweight Sheer Silk for Draping",
        "category": "Women's Wear",
        "brand": "SilkRoute",
        "price": 1800,
        "bulkPrice": 1550,
        "moq": 30,
        "stock": 600,
        "unit": "meters",
        "description": "Elegant, diaphanous silk chiffon with beautiful drape and soft hand-feel. Essential for bridal and couture.",
        "images": [
            "/images/june-gathercole-64yO1CCQAY8-unsplash.jpg"
        ],
        "colors": [
            "Champagne",
            "Blush Pink",
            "Lilac",
            "Ivory"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.9,
        "reviews": 580,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "100% Mulberry Silk",
            "Weight": "8mm",
            "Weave": "Chiffon",
            "Care": "Dry clean only"
        }
    },
    {
        "id": "prod_25",
        "title": "Women's Wrap Dresses (Bulk)",
        "subtitle": "Floral Print Midi Wrap Dresses",
        "category": "Women's Wear",
        "brand": "PrintCraft",
        "price": 980,
        "bulkPrice": 790,
        "moq": 50,
        "stock": 2000,
        "unit": "pieces",
        "description": "Flattering midi wrap dresses in vibrant floral prints. Ready-to-retail garments with excellent quality.",
        "images": [
            "/images/kevin-limbri-0WEX4EEMs6w-unsplash.jpg"
        ],
        "colors": [
            "Floral Red",
            "Floral Blue",
            "Tropical Green"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 870,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Viscose",
            "Length": "Midi",
            "Style": "Wrap",
            "Pattern": "Floral Print"
        }
    },
    {
        "id": "prod_26",
        "title": "Bridal Lehenga Fabric Set",
        "subtitle": "Embroidered Net & Silk Lehenga",
        "category": "Women's Wear",
        "brand": "SilkRoute",
        "price": 5500,
        "bulkPrice": 4800,
        "moq": 10,
        "stock": 200,
        "unit": "sets",
        "description": "Exquisite bridal lehenga fabric set with hand embroidery on net dupatta and raw silk skirt panel.",
        "images": [
            "/images/khalid-boutchich-AGwMgxZs1L0-unsplash.jpg"
        ],
        "colors": [
            "Red & Gold",
            "Pink & Silver",
            "Teal & Gold"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.9,
        "reviews": 310,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "Raw Silk + Net",
            "Embroidery": "Zari & Sequin",
            "Dupatta": "Included",
            "Occasion": "Bridal"
        }
    },
    {
        "id": "prod_27",
        "title": "Women's Linen Trousers",
        "subtitle": "Wide-leg Linen Pants for Summer",
        "category": "Women's Wear",
        "brand": "EcoWeave",
        "price": 780,
        "bulkPrice": 630,
        "moq": 60,
        "stock": 1500,
        "unit": "pieces",
        "description": "Breathable wide-leg linen trousers. Perfect for resort wear, summer collections and sustainable fashion brands.",
        "images": [
            "/images/marco-bianchetti-EvwOjeLu9wc-unsplash.jpg"
        ],
        "colors": [
            "Ecru",
            "Sage Green",
            "Blush",
            "White"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 540,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Linen",
            "GSM": "155 GSM",
            "Fit": "Wide-Leg",
            "Waist": "Elastic + Tie"
        }
    },
    {
        "id": "prod_28",
        "title": "Crop Tops Blank (Women)",
        "subtitle": "Fitted Ribbed Crop Top Blanks",
        "category": "Women's Wear",
        "brand": "BlankStitch",
        "price": 280,
        "bulkPrice": 220,
        "moq": 200,
        "stock": 8000,
        "unit": "pieces",
        "description": "Premium ribbed crop tops in stretch fabric. Soft and form-fitting, ideal for custom printing and labels.",
        "images": [
            "/images/maude-frederique-lavoie-EDSTj4kCUcw-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Black",
            "Dusty Rose",
            "Sage",
            "Lavender"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 1620,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "95% Cotton, 5% Spandex Rib",
            "GSM": "200 GSM",
            "Fit": "Fitted",
            "Length": "Crop"
        }
    },
    {
        "id": "prod_29",
        "title": "Formal Blazer (Women)",
        "subtitle": "Structured Power Blazer in Crepe",
        "category": "Women's Wear",
        "brand": "ProSuits",
        "price": 2100,
        "bulkPrice": 1700,
        "moq": 30,
        "stock": 600,
        "unit": "pieces",
        "description": "Tailored structured blazer for women in premium crepe. Power dressing for corporate and smart casual.",
        "images": [
            "/images/md-salman-tWOz2_EK5EQ-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Ivory",
            "Navy",
            "Camel"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 430,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "Polyester Crepe",
            "Lining": "Full-Lined",
            "Closure": "Single Button",
            "Fit": "Structured"
        }
    },
    {
        "id": "prod_30",
        "title": "Embroidered Anarkali Suit",
        "subtitle": "Ethnic Anarkali with Dupatta Set",
        "category": "Women's Wear",
        "brand": "SilkRoute",
        "price": 3200,
        "bulkPrice": 2700,
        "moq": 20,
        "stock": 400,
        "unit": "pieces",
        "description": "Flared Anarkali kurta with embroidered yoke and matching dupatta. Ready for ethnic retail.",
        "images": [
            "/images/mel-poole-4byBtNuIyIg-unsplash.jpg"
        ],
        "colors": [
            "Royal Blue & Gold",
            "Emerald & Silver",
            "Pink & White"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.8,
        "reviews": 390,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "Georgette + Net",
            "Embroidery": "Chikankari",
            "Length": "Full Floor",
            "Dupatta": "Included"
        }
    },
    {
        "id": "prod_31",
        "title": "Compression Running Tights",
        "subtitle": "High-Performance Compression Leggings",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 890,
        "bulkPrice": 720,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Premium compression tights for running and training. Moisture-wicking, flatlock seams, and pockets.",
        "images": [
            "/images/mojtaba-mosayebzadeh-Z3k5Q7V7mUs-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Navy",
            "Cobalt Blue",
            "Dark Olive"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.8,
        "reviews": 1230,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "80% Nylon, 20% Spandex",
            "Compression": "Graduated",
            "Feature": "Side pocket, UPF 50+",
            "Seams": "Flatlock"
        }
    },
    {
        "id": "prod_32",
        "title": "Sports Bras (Bulk)",
        "subtitle": "Medium Support Athletic Bras",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 420,
        "bulkPrice": 340,
        "moq": 200,
        "stock": 5000,
        "unit": "pieces",
        "description": "Medium-support sports bras with removable pads. Moisture-wicking and breathable for yoga and gym.",
        "images": [
            "/images/nancy-hughes-ajIOpN20TYI-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "White",
            "Sage Green",
            "Dusty Rose",
            "Cobalt"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 980,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "88% Polyester, 12% Spandex",
            "Support": "Medium",
            "Feature": "Removable pads, racerback",
            "Care": "Machine wash cold"
        }
    },
    {
        "id": "prod_33",
        "title": "Athletic Shorts (Unisex)",
        "subtitle": "5\" Inseam Quick-Dry Running Shorts",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 380,
        "bulkPrice": 300,
        "moq": 150,
        "stock": 4000,
        "unit": "pieces",
        "description": "Lightweight quick-dry running shorts with inner liner. Perfect for athletes, gym wear and sports retail.",
        "images": [
            "/images/noble-mitchell-iteGc_x-pMg-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Navy",
            "Charcoal",
            "Royal Blue"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 760,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Polyester",
            "Inseam": "5 inches",
            "Feature": "Inner liner, elastic waist",
            "Pocket": "Zip side"
        }
    },
    {
        "id": "prod_34",
        "title": "Full-Zip Track Jacket",
        "subtitle": "Lightweight Athletic Track Jacket",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 1200,
        "bulkPrice": 980,
        "moq": 80,
        "stock": 2000,
        "unit": "pieces",
        "description": "Smooth full-zip track jacket in moisture-wicking fabric. Ideal for sports teams, gyms and athleisure brands.",
        "images": [
            "/images/paul-hanaoka-4nabmlliGdU-unsplash.jpg"
        ],
        "colors": [
            "Black/White",
            "Navy/Gold",
            "Grey/Red"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 530,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Polyester",
            "Closure": "Full-Zip",
            "Feature": "Thumb holes, raglan sleeves",
            "Fit": "Athletic"
        }
    },
    {
        "id": "prod_35",
        "title": "Yoga Pants (High-Waist)",
        "subtitle": "Buttery Soft High-Waist Leggings",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 780,
        "bulkPrice": 630,
        "moq": 100,
        "stock": 3500,
        "unit": "pieces",
        "description": "Ultra-soft high-waist yoga pants in 4-way stretch fabric. Perfect for yoga, pilates and athleisure wear.",
        "images": [
            "/images/philip-myrtorp-SLEPTFiCtnI-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Dusty Rose",
            "Dark Teal",
            "Lavender"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.9,
        "reviews": 1890,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "80% Nylon, 20% Spandex",
            "Waist": "High-Rise",
            "Feature": "Squat-proof, hidden waistband pocket",
            "UPF": "50+"
        }
    },
    {
        "id": "prod_36",
        "title": "Chef Uniform Set",
        "subtitle": "Restaurant Kitchen Chef Whites Set",
        "category": "Uniforms",
        "brand": "ProSuits",
        "price": 1800,
        "bulkPrice": 1450,
        "moq": 30,
        "stock": 1000,
        "unit": "sets",
        "description": "Professional chef coat and trouser set in durable cotton-polyester. Heat and stain-resistant finish.",
        "images": [
            "/images/prachi-sharma-M-OC9xaSn88-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Black",
            "Houndstooth"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 450,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "65% Polyester, 35% Cotton",
            "Coat Style": "Double-breasted",
            "Feature": "Stain-resistant",
            "Fit": "Regular"
        }
    },
    {
        "id": "prod_37",
        "title": "School Uniform Fabric Roll",
        "subtitle": "Durable Tropical Worsted for Schools",
        "category": "Uniforms",
        "brand": "ProSuits",
        "price": 280,
        "bulkPrice": 240,
        "moq": 200,
        "stock": 8000,
        "unit": "meters",
        "description": "Institutional-grade tropical worsted fabric for school uniforms. Colorfast and highly durable.",
        "images": [
            "/images/raelle-cameron-LqMgDjxUMf4-unsplash.jpg"
        ],
        "colors": [
            "Navy Blue",
            "Grey",
            "Khaki",
            "White"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.4,
        "reviews": 320,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "55% Polyester, 45% Viscose",
            "GSM": "175 GSM",
            "Finish": "Anti-wrinkle",
            "Width": "60 inches"
        }
    },
    {
        "id": "prod_38",
        "title": "Security Guard Uniform",
        "subtitle": "Tactical Cargo Shirt & Pant Set",
        "category": "Uniforms",
        "brand": "TechTex",
        "price": 1400,
        "bulkPrice": 1150,
        "moq": 30,
        "stock": 1200,
        "unit": "sets",
        "description": "Professional security uniform with multiple pockets and durable ripstop construction.",
        "images": [
            "/images/raelle-cameron-nEA6MiZVmMM-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Khaki",
            "Navy Blue"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 280,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "65% Polyester, 35% Cotton Ripstop",
            "Feature": "Multiple pockets, epaulette",
            "Fit": "Regular",
            "Care": "Machine wash"
        }
    },
    {
        "id": "prod_39",
        "title": "Heavy Duty Canvas Cloth",
        "subtitle": "10oz Cotton Canvas for Bags & Shoes",
        "category": "Accessories",
        "brand": "RuggedGear",
        "price": 250,
        "bulkPrice": 210,
        "moq": 150,
        "stock": 4500,
        "unit": "meters",
        "description": "Extremely durable and versatile 10oz canvas fabric. Water-resistant finish available on request.",
        "images": [
            "/images/redicul-pict-SGVyegCsh-U-unsplash.jpg"
        ],
        "colors": [
            "Khaki",
            "Navy",
            "Olive",
            "Natural"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.6,
        "reviews": 430,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton",
            "Weight": "10oz",
            "Weave": "Duck Canvas",
            "Finish": "Water-resistant"
        }
    },
    {
        "id": "prod_40",
        "title": "Leather Belts (Bulk)",
        "subtitle": "Genuine Full-grain Leather Belts",
        "category": "Accessories",
        "brand": "LeatherCo",
        "price": 850,
        "bulkPrice": 680,
        "moq": 50,
        "stock": 2000,
        "unit": "pieces",
        "description": "Full-grain leather belts in classic 35mm width. Premium quality for fashion retail and private labeling.",
        "images": [
            "/images/ricardo-gomez-angel-rNXy6ngoyQ0-unsplash.jpg"
        ],
        "colors": [
            "Tan",
            "Brown",
            "Black"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.7,
        "reviews": 560,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "Full-Grain Leather",
            "Width": "35mm",
            "Buckle": "Solid Brass",
            "Sizes": "28\"-42\""
        }
    },
    {
        "id": "prod_41",
        "title": "Woven Scarves (Bulk)",
        "subtitle": "Modal & Silk Blend Fashion Scarves",
        "category": "Accessories",
        "brand": "SilkRoute",
        "price": 480,
        "bulkPrice": 380,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Lightweight woven scarves in modal-silk blend. Luxuriously soft and suitable for all seasons.",
        "images": [
            "/images/roberto-sorin-yj0TCfEJqYE-unsplash.jpg"
        ],
        "colors": [
            "Ivory",
            "Navy Stripe",
            "Bordeaux",
            "Forest Plaid"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.8,
        "reviews": 720,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "70% Modal, 30% Silk",
            "Size": "70cm x 180cm",
            "Finish": "Hand-rolled edges",
            "Type": "Woven"
        }
    },
    {
        "id": "prod_42",
        "title": "Knitted Beanies (Bulk)",
        "subtitle": "Acrylic Rib-Knit Winter Beanies",
        "category": "Accessories",
        "brand": "WoolHouse",
        "price": 220,
        "bulkPrice": 170,
        "moq": 200,
        "stock": 6000,
        "unit": "pieces",
        "description": "Classic rib-knit beanies in soft acrylic. Perfect for custom embroidery, streetwear and winter retail.",
        "images": [
            "/images/roman-manshin-zUhuGSdsyAQ-unsplash.jpg"
        ],
        "colors": [
            "Black",
            "Heather Grey",
            "Navy",
            "Camel",
            "Olive"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.5,
        "reviews": 1120,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Acrylic",
            "Knit": "Rib 2x2",
            "Feature": "Embroidery-ready",
            "Size": "One Size Fits All"
        }
    },
    {
        "id": "prod_43",
        "title": "Fashion Tote Bags (Blank)",
        "subtitle": "Premium Cotton Canvas Tote Blanks",
        "category": "Accessories",
        "brand": "RuggedGear",
        "price": 150,
        "bulkPrice": 115,
        "moq": 500,
        "stock": 10000,
        "unit": "pieces",
        "description": "Heavy-duty 12oz canvas tote bags with long handles. Perfect for screen printing, branding, and retail.",
        "images": [
            "/images/ryan-hoffman-6Nub980bI3I-unsplash.jpg"
        ],
        "colors": [
            "Natural",
            "Black",
            "Navy"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 2300,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "12oz Cotton Canvas",
            "Handle": "Long Cotton Webbing",
            "Size": "38cm x 42cm",
            "Finish": "Blank/Unprinted"
        }
    },
    {
        "id": "prod_44",
        "title": "Kids' Cotton Rompers (Bulk)",
        "subtitle": "100% Organic Cotton Baby Rompers",
        "category": "Kids' Wear",
        "brand": "TinyWeave",
        "price": 280,
        "bulkPrice": 220,
        "moq": 200,
        "stock": 5000,
        "unit": "pieces",
        "description": "Certified organic cotton rompers for babies and toddlers. Hypoallergenic and machine washable.",
        "images": [
            "/images/ryan-hoffman-982Nb-awyVE-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Mint",
            "Peach",
            "Sky Blue"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.9,
        "reviews": 870,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "100% Organic Cotton",
            "GSM": "160 GSM",
            "Certification": "GOTS",
            "Sizes": "0-3M, 3-6M, 6-12M"
        }
    },
    {
        "id": "prod_45",
        "title": "School T-Shirts for Kids",
        "subtitle": "Durable PE & Sports T-Shirts",
        "category": "Kids' Wear",
        "brand": "BlankStitch",
        "price": 180,
        "bulkPrice": 140,
        "moq": 300,
        "stock": 8000,
        "unit": "pieces",
        "description": "Durable PE t-shirts for school and sports. Fast-dry poly fabric keeps kids cool during activity.",
        "images": [
            "/images/ryan-hoffman-czLSitCJ3Dw-unsplash.jpg"
        ],
        "colors": [
            "Royal Blue",
            "Red",
            "White",
            "Green"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.4,
        "reviews": 650,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Polyester",
            "GSM": "150 GSM",
            "Feature": "Quick-dry, durable",
            "Sizes": "4-14 years"
        }
    },
    {
        "id": "prod_46",
        "title": "Kids' Denim Jeans",
        "subtitle": "Stretch Comfort Denim for Children",
        "category": "Kids' Wear",
        "brand": "IndigoMills",
        "price": 450,
        "bulkPrice": 360,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Adjustable-waist stretch denim jeans designed for active kids. Reinforced knees and comfortable fit.",
        "images": [
            "/images/safwan-thottoli-QFQ6vsou7XA-unsplash.jpg"
        ],
        "colors": [
            "Mid Blue",
            "Dark Wash",
            "Black"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.6,
        "reviews": 420,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "98% Cotton, 2% Elastane",
            "Feature": "Adjustable waist, reinforced knees",
            "Sizes": "4-14 years",
            "Fit": "Regular"
        }
    },
    {
        "id": "prod_47",
        "title": "Bamboo Jersey Fabric",
        "subtitle": "Sustainable Bamboo-Cotton Blend Jersey",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 380,
        "bulkPrice": 320,
        "moq": 80,
        "stock": 2000,
        "unit": "meters",
        "description": "Ultra-soft bamboo-cotton jersey fabric with natural antibacterial properties. Ideal for loungewear.",
        "images": [
            "/images/second-breakfast-49BJS7Dml_Y-unsplash.jpg"
        ],
        "colors": [
            "White",
            "Sage Green",
            "Soft Grey",
            "Ecru"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.8,
        "reviews": 680,
        "inStock": true,
        "featured": true,
        "isNew": true,
        "specs": {
            "Material": "70% Bamboo, 30% Cotton",
            "GSM": "220 GSM",
            "Antibacterial": "Yes",
            "Certification": "OEKO-TEX"
        }
    },
    {
        "id": "prod_48",
        "title": "Hemp Canvas Fabric",
        "subtitle": "100% Organic Hemp Canvas",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 290,
        "bulkPrice": 245,
        "moq": 100,
        "stock": 1800,
        "unit": "meters",
        "description": "Strong, eco-friendly hemp canvas for bags, shoes and sustainable fashion. Naturally UV-resistant.",
        "images": [
            "/images/stephanie-muller-WWUwkeNmXyo-unsplash.jpg"
        ],
        "colors": [
            "Natural Tan",
            "Undyed"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 340,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Organic Hemp",
            "GSM": "340 GSM",
            "UV-Resistant": "Yes",
            "Certification": "GOTS"
        }
    },
    {
        "id": "prod_49",
        "title": "Tencel Lyocell Fabric",
        "subtitle": "Biodegradable Eco-Luxury Fabric",
        "category": "Fabrics",
        "brand": "EcoWeave",
        "price": 340,
        "bulkPrice": 290,
        "moq": 80,
        "stock": 2200,
        "unit": "meters",
        "description": "Premium Tencel Lyocell with a silky-smooth drape, ideal for blouses, dresses and eco-luxury brands.",
        "images": [
            "/images/susan-wilkinson-PyjLCMReMns-unsplash.jpg"
        ],
        "colors": [
            "Soft White",
            "Dusty Blue",
            "Sage",
            "Blush"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.8,
        "reviews": 510,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Tencel Lyocell",
            "GSM": "130 GSM",
            "Biodegradable": "Yes",
            "Certification": "EU Ecolabel"
        }
    },
    {
        "id": "prod_50",
        "title": "Acid-Washed Denim Jacket",
        "subtitle": "Vintage Acid-Wash Denim Blanks",
        "category": "Men's Wear",
        "brand": "IndigoMills",
        "price": 1800,
        "bulkPrice": 1450,
        "moq": 50,
        "stock": 1500,
        "unit": "pieces",
        "description": "Iconic acid-wash denim jackets ready for custom embroidery, patches, or retail. Vintage look guaranteed.",
        "images": [
            "/images/tara-evans-IcvR0jFbsz0-unsplash.jpg"
        ],
        "colors": [
            "Light Acid",
            "Medium Acid",
            "Dark Indigo"
        ],
        "supplierId": "sup_globaltex",
        "supplierName": "Global Textiles Ltd",
        "supplierEmail": "supplier@globaltex.com",
        "rating": 4.7,
        "reviews": 640,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton Denim",
            "Weight": "12oz",
            "Wash": "Acid",
            "Feature": "Chest pocket, wrist buttons"
        }
    },
    {
        "id": "prod_51",
        "title": "Cargo Shorts (Bulk)",
        "subtitle": "6-Pocket Cargo Shorts for Retail",
        "category": "Men's Wear",
        "brand": "UrbanThread",
        "price": 620,
        "bulkPrice": 490,
        "moq": 100,
        "stock": 3000,
        "unit": "pieces",
        "description": "Classic 6-pocket cargo shorts in durable cotton twill. Ready for embroidery and private labeling.",
        "images": [
            "/images/the-ian-ZCoqcrWp9GY-unsplash.jpg"
        ],
        "colors": [
            "Khaki",
            "Olive",
            "Black",
            "Navy"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.5,
        "reviews": 880,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Cotton Twill",
            "GSM": "240 GSM",
            "Pockets": "6",
            "Length": "Knee-length"
        }
    },
    {
        "id": "prod_52",
        "title": "Waistcoat / Vest Suit",
        "subtitle": "Formal 5-Button Waistcoat",
        "category": "Men's Wear",
        "brand": "ProSuits",
        "price": 1600,
        "bulkPrice": 1280,
        "moq": 30,
        "stock": 600,
        "unit": "pieces",
        "description": "Classic 5-button formal waistcoat in poly-viscose. Used in wedding suits and hospitality uniforms.",
        "images": [
            "/images/tim-mossholder-AQjSAPNLjGI-unsplash.jpg"
        ],
        "colors": [
            "Charcoal",
            "Navy",
            "Ivory",
            "Black"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.6,
        "reviews": 290,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "70% Polyester, 30% Viscose",
            "Buttons": "5",
            "Back": "Adjustable strap",
            "Lining": "Satin"
        }
    },
    {
        "id": "prod_53",
        "title": "Embroidery Thread Cones",
        "subtitle": "Polyester Machine Embroidery Thread",
        "category": "Accessories",
        "brand": "EcoThread",
        "price": 85,
        "bulkPrice": 65,
        "moq": 500,
        "stock": 50000,
        "unit": "cones",
        "description": "High-sheen polyester embroidery thread for industrial machines. 5000m per cone, colorfast and tangle-free.",
        "images": [
            "/images/tuananh-blue-2QSK4kFoVZE-unsplash.jpg"
        ],
        "colors": [
            "Full Pantone Range (300+ colors)"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.7,
        "reviews": 3400,
        "inStock": true,
        "featured": false,
        "isNew": false,
        "specs": {
            "Material": "100% Polyester",
            "Length": "5000m/cone",
            "Weight": "120D/2",
            "Compatibility": "All industrial machines"
        }
    },
    {
        "id": "prod_54",
        "title": "Swim & Beachwear Fabric",
        "subtitle": "Chlorine-Resistant Lycra® Swimwear",
        "category": "Activewear",
        "brand": "ActiveFit",
        "price": 520,
        "bulkPrice": 440,
        "moq": 80,
        "stock": 1500,
        "unit": "meters",
        "description": "Chlorine-resistant Lycra® blend for swimwear. UPF 50+, excellent stretch recovery, vibrant color retention.",
        "images": [
            "/images/tuananh-blue-9yoXrG6Er_g-unsplash.jpg"
        ],
        "colors": [
            "Cobalt Blue",
            "Black",
            "Neon Pink",
            "Tropical Print"
        ],
        "supplierId": "sup_fashionretail",
        "supplierName": "FashionRetail Co.",
        "supplierEmail": "supplier@fashionretail.com",
        "rating": 4.8,
        "reviews": 560,
        "inStock": true,
        "featured": true,
        "isNew": false,
        "specs": {
            "Material": "80% Nylon, 20% Lycra®",
            "Chlorine Resistance": "High",
            "UPF": "50+",
            "Stretch": "4-way"
        }
    },
    {
        "id": "prod_55",
        "title": "Tie & Dye Fabric Rolls",
        "subtitle": "Hand Tie-Dyed Cotton Fabric",
        "category": "Fabrics",
        "brand": "PrintCraft",
        "price": 310,
        "bulkPrice": 260,
        "moq": 60,
        "stock": 1200,
        "unit": "meters",
        "description": "Artisan hand tie-dyed cotton fabric with unique one-of-a-kind patterns. Great for boho and festival fashion.",
        "images": [
            "/images/tuananh-blue-fB9Ex6Q5L_g-unsplash.jpg"
        ],
        "colors": [
            "Indigo Blue",
            "Sunset Orange",
            "Earth Tones",
            "Psychedelic Mix"
        ],
        "supplierId": "sup_silkroute",
        "supplierName": "SilkRoute Exports",
        "supplierEmail": "supplier@silkroute.com",
        "rating": 4.6,
        "reviews": 420,
        "inStock": true,
        "featured": false,
        "isNew": true,
        "specs": {
            "Material": "100% Cotton",
            "GSM": "140 GSM",
            "Dye": "Reactive Hand Dye",
            "Pattern": "Unique (No two same)"
        }
    }
];
  // Seed Users into DB if empty
  const existingUsers = db.read('users');
  if (existingUsers.length === 0) {
    db.write('users', initialUsers);
    console.log('Seeding initial B2B users...');
  }

  // Seed Products safely: ONLY add missing initial items, NEVER overwrite custom user items!
  const existingProducts = db.read('products');
  if (existingProducts.length === 0) {
    db.write('products', initialProducts);
    console.log('Database seeded with fresh Textile products in Indian Rupees (₹)!');
  } else {
    // Overwrite for the reset
    db.write('products', initialProducts);
  }

  // Seed Orders if empty
  const existingOrders = db.read('orders');
  if (existingOrders.length === 0) {
    db.write('orders', [
      {
        id: 'PO-2026-001',
        buyerId: 'buyer_retailhub',
        buyerName: 'Urban Styles Boutique',
        buyerEmail: 'buyer@retailhub.com',
        supplierId: 'sup_globaltex',
        supplierName: 'Global Textiles Ltd',
        supplierEmail: 'supplier@globaltex.com',
        items: [
          {
            productId: 'prod_1',
            title: 'Premium Organic Cotton Roll (200 TC)',
            quantity: 200,
            unitPrice: 120,
            color: 'Natural White',
            totalPrice: 24000
          }
        ],
        totalAmount: 24000,
        orderType: 'Bulk Commercial Order',
        shippingAddress: '101 Fashion St, Mumbai, MH 400001',
        status: 'Preparing',
        createdAt: new Date().toISOString()
      }
    ]);
  } else {
    // Clear orders for a clean reset
    db.write('orders', []);
  }
};
