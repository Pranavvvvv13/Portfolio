# 🌾 Pranav's Minimalist 3D Portfolio Website (Flask + Three.js + Vercel)

A modern, minimalist full-stack portfolio website created for **Pranav** (B.Tech CSE with AI & ML Specialization student at SRM Institute of Science and Technology, Ramapuram). Built with a **Flask Python backend** for **Vercel Serverless Functions**, coupled with a **Three.js WebGL 3D interactive background** and a warm white & beige aesthetic.

---

## ✨ Features

- **⚡ Serverless Python Backend**: Powered by Flask in `api/index.py` configured for Vercel's `@vercel/python` builder. Serves JSON APIs (`/api/projects`, `/api/skills`, `/api/learning`, `/api/contact`) and template HTML.
- **🎨 Warm White & Beige Palette**: Clean `#FBF9F5` canvas, charcoal `#1C1C1C` text, and terracotta `#C86D51` / bronze `#A67C52` accents.
- **🖼️ Three.js 3D WebGL Canvas**: Monochromatic bronze TorusKnot geometry, ambient lighting, champagne dust particles, and mouse parallax damping.
- **📄 Resume Download**: Direct link to `/static/Pranav_Resume.pdf`.
- **📂 Categorized Skill Matrix & Currently Learning Cards**: Grouped into Programming, Web Development, AI/ML, Tools, and Other.

---

## 🛠️ Project Structure

```text
├── api/
│   └── index.py            # Main Flask backend & Vercel serverless entry point
├── templates/
│   └── index.html          # HTML5 single-page template with WebGL canvas
├── static/
│   ├── css/
│   │   └── style.css       # Warm beige CSS design system & responsive layout
│   ├── js/
│   │   ├── organic-flow.js # Organic Canvas background scene script
│   │   └── main.js         # API fetches, project filter, modal & contact form
│   └── ResumePK.pdf        # Resume asset
├── requirements.txt        # Python dependencies (Flask)
├── vercel.json             # Vercel serverless routing configuration
└── README.md               # Setup and deployment documentation
```

---

## 💻 Local Development Setup

```bash
pip install -r requirements.txt
python api/index.py
```

Navigate to: `http://127.0.0.1:5000`

---

## 🚀 Deploying to Vercel

Push the project to GitHub and import it on Vercel for zero-config serverless Python deployment!
