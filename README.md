# 🔍 GitHub Profile Finder

A sleek, terminal-themed React app to search and explore any GitHub user's profile, stats, and top repositories.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:5173
```

---

## 📁 Project Structure

```
github-finder/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root component
    ├── App.module.css        # Root styles
    ├── styles/
    │   └── global.css        # CSS variables & base styles
    ├── hooks/
    │   └── useGithub.js      # GitHub API fetch logic
    ├── utils/
    │   └── helpers.js        # formatNumber, lang colors, etc.
    └── components/
        ├── Background.jsx    # Animated grid + scanline
        ├── Background.module.css
        ├── SearchBar.jsx     # Search input + button
        ├── SearchBar.module.css
        ├── ProfileCard.jsx   # User profile display
        ├── ProfileCard.module.css
        ├── RepoCard.jsx      # Single repo card
        ├── RepoCard.module.css
        └── Icon.jsx          # SVG icon components
```

## ✨ Features

- 🔍 Search any GitHub username
- 👤 Profile: avatar, name, bio, location, company, website, Twitter
- 📊 Stats: Repos, Followers, Following, Gists
- 📁 Top 6 repositories with language, stars, forks
- 🔗 Direct link to GitHub profile
- ✅ Hireable badge indicator
- ⚠️ Handles 404 & rate limit errors

## 🛠 Tech Stack

- React 18
- Vite
- CSS Modules
- GitHub REST API (no auth required)
