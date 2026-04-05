# 🚀 Agent Run Panel

A real-time UI panel to visualize how AI agents execute complex research workflows — including task spawning, parallel execution, retries, partial outputs, and final synthesis.

---

## 📌 Overview

This project simulates an **agentic workflow system** where a coordinator breaks down a research query into multiple tasks handled by different agents.

The UI allows users (analysts) to **watch the execution live**, understand what is happening, and build trust in the system.

---

## ✨ Features

* ✅ Real-time event streaming (mocked)
* ✅ Run header with query + status
* ✅ Task list with:

  * Agent name
  * Status (running, complete, failed, cancelled)
  * Outputs (partial + final)
* ✅ Parallel task grouping (grid layout)
* ✅ Retry handling (failed → running)
* ✅ Cancelled state (neutral, non-alarming)
* ✅ Agent thoughts (collapsible UI)
* ✅ Final output highlighted
* ✅ Empty / idle state
* ✅ Modern UI with Tailwind CSS

---

## 🧠 Key Concepts Implemented

* Agent orchestration visualization
* Parallel execution clarity
* Task lifecycle tracking (history)
* Real-time UI updates
* Analyst-friendly UX design

---

## 🛠️ Tech Stack

* React (Hooks, Functional Components)
* Vite
* Tailwind CSS
* Local mock event emitter (setTimeout-based)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd agent-run-panel
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the project

```bash
npm run dev
```

---

## 🔄 Switching Between Fixtures

You can switch between **success** and **error** runs:

👉 Open `App.jsx`

```js
import success from "./mock/fixtures/run_success.json";
import error from "./mock/fixtures/run_error.json";

const events = success; // change to error if needed
```

---

## 📂 Project Structure

```
src/
 ├── components/
 │   ├── RunHeader.jsx
 │   ├── TaskItem.jsx
 │   ├── TaskList.jsx
 │   ├── FinalOutput.jsx
 │   └── AgentThoughts.jsx
 │
 ├── hooks/
 │   └── useAgentRun.js
 │
 ├── mock/
 │   ├── emitter.js
 │   └── fixtures/
 │       ├── run_success.json
 │       └── run_error.json
 │
 ├── App.jsx
 └── main.jsx
```

---

## ⚠️ Known Limitations

* No backend (fully mocked)
* Dependency relationships are not visualized as a graph
* Tool calls and results are basic (can be enhanced further)
* UI can be further improved with animations

---

## 💡 Future Improvements

* Add timeline visualization for tasks
* Better dependency graph UI
* Add loading animations and transitions
* Improve tool call visualization
* Add filtering (by agent, status)

---

## 🎯 Assignment Goals Achieved

* Clear visualization of agent workflows
* Parallel execution representation
* Retry + failure handling
* Analyst-friendly UI and UX
* Real-time simulation with realistic timing

---

## 👤 Author

**Aakash Nishad**
MERN Stack Developer

---

## 📬 Submission Note

The most challenging part was designing the UI to clearly represent retry and cancellation states without confusing the user. I focused on maintaining clarity while preserving real-time updates.

One improvement I would suggest in the event schema is providing more structured dependency metadata, which would simplify frontend visualization.

---
