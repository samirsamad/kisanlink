# 🌾 KisanLink

> Empowering Indian farmers with transparency, real-time crop tracking, and direct market access.

![KisanLink Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

---

## 📌 About

**KisanLink** is a modern web application built to bridge the gap between Indian farmers and the market. It provides farmers with real-time insights, supply chain tracking, and a direct platform to list and sell their produce — cutting out middlemen and improving transparency.

Built with ❤️ using React, TypeScript, Tailwind CSS, and Google Gemini AI.

---

## ✨ Features

| Page | Description |
|------|-------------|
| 🏠 **Home** | Landing page with mission, stats, and call-to-action |
| 🌱 **My Crops (Dashboard)** | Track your crops, weather, and growth status |
| 🚚 **Track** | Real-time supply chain and delivery tracking |
| 🛒 **Market** | Browse and list produce for direct market access |

---

## 🛠️ Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
- **AI:** Google Gemini AI (`@google/genai`)
- **Backend:** Express.js + dotenv

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/kisanlink.git
cd kisanlink

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
```

Open `.env.local` and add your Gemini API key:

```env
GEMINI_API_KEY="your_gemini_api_key_here"
```

### Run Locally

```bash
npm run dev
```

App will be running at → **http://localhost:3000**

---

## 📁 Project Structure

```
kisanlink/
├── src/
│   ├── App.tsx          # Main app — all pages & components
│   ├── main.tsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML shell
├── package.json         # Dependencies & scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── .env.example         # Environment variable template
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type checks |

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |
| `APP_URL` | Deployed app URL (for production) | Optional |

> ⚠️ Never commit your `.env.local` file. It is already excluded via `.gitignore`.

---

## 🌐 Deploy

You can deploy this app easily on:

- **[Vercel](https://vercel.com)** — Connect your GitHub repo and set `GEMINI_API_KEY` in Environment Variables
- **[Netlify](https://netlify.com)** — Same process, works out of the box with Vite

---

## 📄 License

This project is licensed under the **Apache-2.0 License**.

---

<div align="center">
  Made with 🌾 for Indian farmers
</div>
