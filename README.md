# Go Learning Path

A chapter-by-chapter guided web app for learning the Go programming language. Each chapter includes lesson content, a quiz to test your understanding, and hands-on coding exercises.

## Features

- **7 guided chapters** — from Hello World to concurrency basics
- **Interactive quizzes** — multiple-choice questions with instant feedback (70% to pass)
- **Coding exercises** — starter code, hints, and solutions for hands-on practice
- **Progress tracking** — your completion status is saved in the browser (localStorage)

## Chapters

1. Getting Started with Go
2. Variables & Types
3. Control Flow
4. Functions
5. Structs & Methods
6. Error Handling
7. Concurrency Basics

## Clone and run locally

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
