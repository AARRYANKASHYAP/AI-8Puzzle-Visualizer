# Interactive 8-Puzzle Problem Solver using AI Search Algorithms

An interactive, browser-based full-stack web application developed to visualize and compare both uninformed and informed state-space search algorithms solving the classic **8-Puzzle Problem**.

Course: **Artificial Intelligence** Primary Focus Topic: **Iterative Deepening Depth-Limited Search (IDDLS)** ---

## 🚀 Live Demo & Repository
* **GitHub Repository:** [https://github.com/your-username/AI-8Puzzle-Visualizer](https://github.com/your-username/AI-8Puzzle-Visualizer)
* **Live Website (GitHub Pages):** [https://your-username.github.io/AI-8Puzzle-Visualizer](https://your-username.github.io/AI-8Puzzle-Visualizer)

---

## 🛠️ Technologies Used
* **HTML5:** Semantic markup and layout structure.
* **CSS3 & Bootstrap 5:** Modern styling, custom 3D tile components, and responsive grid design.
* **JavaScript (ES6):** Core engine logic, search algorithms, heuristics, and state-machine animation controls written entirely from scratch.

---

## 🔍 Search Algorithms Implemented
The application implements both uninformed and informed search techniques:
1. **Breadth-First Search (BFS):** Explores nodes level-by-level using a FIFO queue, guaranteeing an optimal solution path.
2. **Depth-First Search (DFS):** Explores down paths using a LIFO stack.
3. **Depth-Limited Search (DLS):** DFS bounded by a maximum depth limit.
4. **Iterative Deepening DLS (IDDLS) *[Assigned Topic]*:** Incrementally increases depth limits, combining the memory efficiency of DFS with the completeness/optimality of BFS.
5. **Greedy Best-First Search (GBFS):** Informed search evaluating nodes purely using a heuristic function $f(n) = h(n)$.
6. **A* Search:** Informed search evaluating nodes using total estimated path cost $f(n) = g(n) + h(n)$.

---

## 🧮 Heuristic Functions
For informed searches (GBFS and A*), the application incorporates two standard heuristics:
* **Misplaced Tiles:** Counts the number of tiles that are out of place relative to the goal state.
* **Manhattan Distance:** Calculates the sum of the absolute differences between the current coordinates of each tile and its goal coordinates.

---

## ✨ Key Features & Functionality
* **Dual Puzzle Creation:** Input custom initial and goal states manually, or instantly generate a mathematically verified random solvable puzzle layout using inversion counting.
* **Step-by-Step Visualization:** Real-time animation of the blank tile moving across the 3x3 grid toward the goal state.
* **Interactive Playback Controls:** Fully functional **Run**, **Pause**, **Resume**, **Next Step**, **Previous Step**, and **Reset** controls.
* **Live Statistics Panel:** Tracks nodes generated, nodes expanded, current search depth, and execution time in milliseconds.
* **Side-by-Side Algorithm Comparison:** Features a benchmark race mode that executes all 6 search algorithms against the exact same puzzle instance and compiles the metrics into a performance comparison table.
* **Algorithm Documentation:** Built-in theory accordion detailing working principles, advantages, limitations, time/space complexity, completeness, and optimality for every algorithm.

---

## 🏃‍♂️ How to Run the Project Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/AI-8Puzzle-Visualizer.git](https://github.com/your-username/AI-8Puzzle-Visualizer.git)