<div align="center">

# 🧠 Quiz App

A lightweight, fast, and responsive multiple‑choice quiz built with **React 19 + Vite**.

</div>

## ✨ Features

- Dynamic question navigation (Next + result summary)
- Immediate feedback (correct / wrong highlighting)
- Score tracking
- Reset & replay functionality
- Clean, minimal UI with gradient background
- Zero backend – fully client‑side

## 🗂 Project Structure

```
src/
	assets/data.js        # Quiz question data
	Components/Quiz/      # Quiz component + styles
	App.jsx               # Root component
	main.jsx              # Entry (React root + StrictMode)
	index.css             # Global styles
```

## 🚀 Getting Started

### Prerequisites

Node.js 18+ (recommended) and npm.

### Install

```bash
npm install
```

### Run Dev Server (with HMR)

```bash
npm run dev
```

Open the printed localhost URL (usually `http://localhost:5173`).

### Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

Output goes to `dist/`.

### Preview Production Build

```bash
npm run preview
```

## 🧩 How It Works

Each question object (in `data.js`) includes:

```js
{
  question, option1, option2, option3, option4, ans;
}
```

`ans` is the 1‑based index of the correct option. The `Quiz` component locks selection after one click, highlights the chosen option, and reveals the correct one if missed.

## 📝 Adding / Editing Questions

Open `src/assets/data.js` and append new objects following the existing shape. Ensure `ans` matches one of the 4 options.

## 📸 Screenshot

Add a screenshot at: `docs/screenshot.png` and it will render below.

![Screenshot](docs/screenshot.png)

## 🛠 Tech Stack

- React 19
- Vite 7
- ESLint 9

## 🔮 Possible Enhancements

- Timer per question
- Animate the correct/wrong answers with Framer Motion
- Progress bar
- Category / difficulty selection
- Persist scores (localStorage)
- Shuffle questions & answers
- Keyboard navigation

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit with clear messages
4. Open a Pull Request

## 📄 License

MIT – see [LICENSE](./LICENSE).

## 🙌 Acknowledgements

Built from a clean Vite + React setup. Inspired in part by resources from:

- https://www.youtube.com/@GreatStackDev

Feel free to remix and extend.

---

Enjoy the quiz! 🎯
