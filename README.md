# Go Learning Path

A chapter-by-chapter guided web app for learning the Go programming language. Each chapter includes lesson content, a quiz to test your understanding, and hands-on coding exercises.

## Features

- **14 guided chapters** in two phases — Foundations, then Advanced Topics
- **Interactive quizzes** — multiple-choice questions with instant feedback (70% to pass)
- **Coding exercises** — starter code, hints, and solutions for hands-on practice
- **Progress tracking** — your completion status is saved in the browser (localStorage)

## Chapters

### Phase 1 — Foundations

1. Getting Started with Go
2. Variables & Types
3. Control Flow
4. Functions
5. Structs & Methods
6. Error Handling
7. Concurrency Basics

### Phase 2 — Advanced Topics

8. Interfaces
9. Generics
10. Packages & Modules
11. Testing
12. Context
13. HTTP Servers & Clients
14. JSON, Files & Encoding

## Test on this Windows PC

Local checkout path: `C:\Users\panka\projects\go-learning-path`

In **PowerShell**:

```powershell
# 1. Clone / update the repo at that path
powershell -ExecutionPolicy Bypass -File .\scripts\clone-local.ps1

# 2. Open the folder in Cursor Desktop
cursor "C:\Users\panka\projects\go-learning-path"

# 3. Serve the app (http://localhost:8080)
.\serve.cmd

# 4. Attach this PC as a My Machines worker for local Cloud Agent runs
powershell -ExecutionPolicy Bypass -File .\scripts\start-local-worker.ps1
```

Keep the worker window open. At [cursor.com/agents](https://cursor.com/agents), pick **panka-pc** in the environment / Run on dropdown so tool calls execute in this checkout.

In Cursor Desktop, use **Terminal → Run Task → Serve Go Learning Path**, or F5 to open the app in the browser.

If `clone-local.ps1` is not on disk yet (first clone), run:

```powershell
git clone https://github.com/vrAxiom/go-learning-path.git "C:\Users\panka\projects\go-learning-path"
cd "C:\Users\panka\projects\go-learning-path"
git checkout cursor/go-learning-path-app-2df7
```

## Clone and run locally (macOS / Linux)

```bash
git clone https://github.com/vrAxiom/go-learning-path.git
cd go-learning-path
git checkout cursor/go-learning-path-app-2df7   # or main after merge

chmod +x serve.sh
./serve.sh
# open http://localhost:8080
```

No build step is required. You can also open `index.html` directly in a browser, or use another static server:

```bash
python3 -m http.server 8080
# or: npx serve .
```

## How It Works

1. Start from the welcome screen and click **Start Chapter 1**
2. Read the lesson content in the **Learn** tab
3. Take the **Quiz** — score at least 70% to mark the chapter complete
4. Practice with **Exercises** — expand each card for starter code, hints, and solutions
5. Navigate between chapters using the sidebar or prev/next buttons

Progress is stored in `localStorage` under the key `go-learning-progress`.

## Free hosting (recommended: GitHub Pages)

Cursor does **not** host websites. It can help you **set up** deployment, but the app itself runs on a static host.

This repo is a plain static site (HTML/CSS/JS), so **GitHub Pages is the best free option** — no server, no build step, and your repo is already on GitHub.

### One-time setup (after merging to `main`)

1. Open **GitHub → repo → Settings → Pages**
2. Under **Build and deployment**, set **Source** to **GitHub Actions**
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually)

The workflow in `.github/workflows/pages.yml` publishes the repo root. Your site will be at:

`https://vraxiom.github.io/go-learning-path/`

(Use your GitHub username/org if different.)

### Other free options

| Host | Good for | Notes |
|------|----------|--------|
| [Cloudflare Pages](https://pages.cloudflare.com/) | Static sites | Connect GitHub; no build command; output = `/` |
| [Netlify](https://www.netlify.com/) | Static sites | Drag-and-drop folder or Git deploy |
| [Vercel](https://vercel.com/) | Static sites | Import GitHub repo; framework preset = Other |
| [Railway](https://railway.app/) | Apps with backends | Overkill for this app; use only if you add a server later |

**Exercise Check** calls `play.golang.org` from the browser. That works on any of these hosts (HTTPS + CORS).

### Deploy with Cursor

Ask a Cursor agent to add or run the GitHub Pages workflow, or use **Railway / Netlify** if you prefer their dashboard. Cursor Cloud Agents edit the repo and push; the live URL comes from the host you enable in GitHub (or another provider).
