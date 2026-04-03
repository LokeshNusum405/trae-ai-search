# 🔮 NeuralSearch — AI-Powered Search UI

> **Built with [TRAE](https://www.trae.ai) for the HackPrix Build with TRAE Challenge @ Hyderabad**

NeuralSearch is a sleek, AI-powered search interface that goes beyond keyword matching. It understands your intent, extracts entities, ranks results by semantic relevance, and surfaces exactly what you need — all in real time.

![NeuralSearch Preview](https://img.shields.io/badge/Built%20With-TRAE-6c63ff?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem0tMiAxNWwtNS01IDEuNDEtMS40MUwxMCAxNC4xN2w3LjU5LTcuNTlMMTkgOGwtOSA5eiIvPjwvc3ZnPg==)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Live Search** | Real results via Wikipedia REST API — no API key needed |
| 🧠 **AI Intent Analysis** | Detects entities, topics, and query intent in real time |
| 🎯 **Semantic Relevance Scoring** | Each result gets a % match score with a visual indicator |
| ✦ **AI Generated Summary** | Top result surfaced as a distinguished AI knowledge card |
| 🗂️ **Smart Filter Tabs** | Filter by Articles, Concepts, People, or Places |
| 🔗 **Related Searches** | Intelligent follow-up suggestions |
| 💡 **Keyword Highlighting** | Query terms highlighted in titles and snippets |
| ⚡ **Loading Steps Animation** | Step-by-step "AI thinking" loader |
| 🎨 **Dark Glassmorphism UI** | Premium dark theme with animated gradients & orbs |

---

## 🗂️ Project Structure

```
neuralsearch/
├── index.html      # Main HTML shell
├── styles.css      # All styles (glassmorphism, animations, layout)
├── script.js       # Search logic, AI analysis, Wikipedia API
├── package.json    # Project metadata & dev server script
├── .gitignore      # Git ignore rules
└── README.md       # This file
```

---

## 🚀 Getting Started

### Option 1 — Open directly (no install)
Just open `index.html` in any browser. No build step needed.

### Option 2 — Dev server with live reload
```bash
npm install
npm run dev
```
Runs at `http://localhost:3000`

---

## 🌐 How It Works

1. User types a query → autocomplete suggestions appear
2. On search → Wikipedia REST API is called (free, no key needed)
3. Results are scored using a semantic relevance algorithm
4. AI intent analysis detects entities and topic categories
5. Results are displayed with relevance bars, category tags, and keyword highlights
6. The top result is shown as a dedicated **AI Generated Summary** card

---

## 🏆 HackPrix Build with TRAE Challenge

This project was built as part of the **Build with TRAE @ Hyderabad** hackathon.

- **Event**: Build with TRAE @ Hyderabad
- **Organiser**: [HackPrix](https://hackprix.tech)
- **Built with**: [TRAE AI IDE](https://www.trae.ai)
- **Submission**: [Submit here](https://tally.so/r/2ELgjL)

---

## 📄 License

MIT — free to use, modify, and share.
