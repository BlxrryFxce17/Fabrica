<div align="center">
  <h1>Fabrica</h1>
  <p>A B2B textile marketplace prototype for browsing fabrics, managing buyer and supplier workflows, and finding products with natural-language search.</p>
  <p>
    <a href="https://fabrica-roan.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-000000?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" alt="Live Demo" /></a>
    <a href="#getting-started"><img src="https://img.shields.io/badge/Getting_Started-1D4ED8?style=for-the-badge" alt="Getting Started" /></a>
    <a href="https://fabrica-roan.vercel.app/api/health"><img src="https://img.shields.io/badge/API_Health-334155?style=for-the-badge" alt="API Health" /></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-087EA4?style=for-the-badge&amp;logo=react&amp;logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/Vite-573DD1?style=for-the-badge&amp;logo=vite&amp;logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-087F93?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Express-30363D?style=for-the-badge&amp;logo=express&amp;logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&amp;logo=postgresql&amp;logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/Hugging_Face-C47F00?style=for-the-badge&amp;logo=huggingface&amp;logoColor=white" alt="Hugging Face" />
  </p>
</div>

---

## Features

- Browse a seeded textile catalog and compare pricing, available quantities, and minimum order quantities.
- Use the sourcing assistant to search for fabric in plain language. Results depend on the catalog and the configured Hugging Face service.
- Explore buyer and supplier dashboards, catalog and order workflows, and light and dark themes.
- Browse with animated product sections and a coverflow-style home page.

## Getting Started

Use Node.js and npm. From the repository root:

```bash
git clone https://github.com/BlxrryFxce17/Fabrica.git
cd Fabrica
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development script starts Vite and Express together; the client proxies `/api` to Express on port 5000 by default. A read-only [local health endpoint](http://localhost:5000/api/health) reports which datastore is running.

The dev server can fall back to a JSON-backed datastore when PostgreSQL is not connected. For the AI route, set your own server-side `HF_TOKEN` as needed; `HF_MODEL` can override the default. Keep provider credentials out of Git and out of Vite client variables.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, and Lucide icons.
- **Backend:** Node.js and Express for authentication, products, orders, and sourcing.
- **Data and inference:** PostgreSQL with a file-backed JSON fallback, plus Hugging Face inference.

Run `npm run build` to create the Vite production bundle, or `npm run preview` to preview it locally. Fabrica was built for the B2B Marketplace Hackathon and is a prototype, not a production purchasing system.

## License

All rights reserved.
