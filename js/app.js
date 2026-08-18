document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const btnRun = document.getElementById('btn-run');
    const btnRandom = document.getElementById('btn-random');
    const inputInitial = document.getElementById('initial-state');
    const inputGoal = document.getElementById('goal-state');

    // Interactive Control Buttons
    const btnPause = document.getElementById('btn-pause');
    const btnResume = document.getElementById('btn-resume');
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const btnReset = document.getElementById('btn-reset');

    // 1. Initialize the board on page load
    Visualizer.updateBoard(PuzzleEngine.parseState(inputInitial.value));

    // 2. Handle "Generate Random Puzzle" Button
    btnRandom.addEventListener('click', () => {
        const randomState = PuzzleEngine.generateRandomSolvable();
        inputInitial.value = randomState;
        Visualizer.updateBoard(PuzzleEngine.parseState(randomState));
    });

    // 3. Handle "Run" Button
    btnRun.addEventListener('click', () => {
        // Read inputs (increased default depth limit fallback to 50 for deeper random puzzles)
        const initialState = PuzzleEngine.parseState(inputInitial.value);
        const goalState = PuzzleEngine.parseState(inputGoal.value);
        const depthLimit = parseInt(document.getElementById('depth-limit').value, 10) || 50;
        const algorithm = document.getElementById('algorithm-select').value;
        const heuristic = document.getElementById('heuristic-select').value;

        // Reset UI before running
        btnRun.disabled = true;
        btnRun.textContent = 'Running...';
        btnPause.disabled = true;
        btnResume.disabled = true;
        btnNext.disabled = true;
        btnPrev.disabled = true;

        setTimeout(() => {
            let result;

            // Execute the selected algorithm
            if (algorithm === 'iddls') {
                result = Algorithms.iddls(initialState, goalState, depthLimit);
            } else if (algorithm === 'bfs') {
                result = Algorithms.bfs(initialState, goalState);
            } else if (algorithm === 'dfs') {
                result = Algorithms.dfs(initialState, goalState);
            } else if (algorithm === 'dls') {
                result = new SearchResult();
                let start = performance.now();
                Algorithms.dls(initialState, PuzzleEngine.getStateKey(goalState), depthLimit, result);
                result.executionTime = performance.now() - start;
            } else if (algorithm === 'gbfs') {
                result = Algorithms.gbfs(initialState, goalState, heuristic);
            } else if (algorithm === 'astar') {
                result = Algorithms.astar(initialState, goalState, heuristic);
            }

            // Update UI with results
            Visualizer.updateStats(result);

            if (result.solutionFound) {
                // Animate the tiles to the goal state using the state machine trace
                let pathTrace = [];
                let curr = [...initialState];
                pathTrace.push({ type: 'solution', state: [...curr] });
                
                for(let action of result.path) {
                    const blankIdx = PuzzleEngine.getBlankIndex(curr);
                    const row = Math.floor(blankIdx / 3);
                    const col = Math.floor(blankIdx % 3);
                    let newRow = row, newCol = col;
                    if (action === 'Up') newRow -= 1;
                    if (action === 'Down') newRow += 1;
                    if (action === 'Left') newCol -= 1;
                    if (action === 'Right') newCol += 1;
                    
                    const newBlankIdx = newRow * 3 + newCol;
                    [curr[blankIdx], curr[newBlankIdx]] = [curr[newBlankIdx], curr[blankIdx]];
                    pathTrace.push({ type: 'solution', state: [...curr] });
                }
                
                Visualizer.loadTrace(pathTrace);
                Visualizer.play(() => {
                    alert("Goal Reached Successfully!");
                });
                
                // Enable interactive playback controls
                btnPause.disabled = false;
                btnNext.disabled = false;
                btnPrev.disabled = false;

            } else {
                alert(`No solution found within depth limit of ${depthLimit}. Try increasing the Depth Limit or generating a new puzzle.`);
            }

            // Reset button state
            btnRun.disabled = false;
            btnRun.textContent = '▶ Run';

        }, 50); 
    });

    // 4. Interactive Controls
    btnPause.addEventListener('click', () => {
        Visualizer.pause();
        btnPause.disabled = true;
        btnResume.disabled = false;
    });

    btnResume.addEventListener('click', () => {
        Visualizer.play();
        btnResume.disabled = true;
        btnPause.disabled = false;
    });

    btnNext.addEventListener('click', () => {
        Visualizer.stepNext();
        btnPause.disabled = true;
        btnResume.disabled = false;
    });

    btnPrev.addEventListener('click', () => {
        Visualizer.stepPrev();
        btnPause.disabled = true;
        btnResume.disabled = false;
    });

    btnReset.addEventListener('click', () => {
        const initialState = PuzzleEngine.parseState(inputInitial.value);
        Visualizer.reset(initialState);
        btnPause.disabled = true;
        btnResume.disabled = true;
        btnNext.disabled = true;
        btnPrev.disabled = true;
    });

    // 5. Handle "Race All Algorithms" Button for Comparison Table
    const btnCompare = document.getElementById('btn-compare');
    const tbody = document.getElementById('comparison-tbody');

    btnCompare.addEventListener('click', () => {
        const initialState = PuzzleEngine.parseState(inputInitial.value);
        const goalState = PuzzleEngine.parseState(inputGoal.value);
        const depthLimit = parseInt(document.getElementById('depth-limit').value, 10) || 50;
        const heuristic = document.getElementById('heuristic-select').value;

        // Freeze button and show loading state
        btnCompare.disabled = true;
        btnCompare.textContent = 'Running Race...';
        tbody.innerHTML = '<tr><td colspan="6" class="text-primary fw-bold">Calculating performance metrics... Please wait.</td></tr>';

        setTimeout(() => {
            tbody.innerHTML = ''; // Clear the table

            const algorithmsToRun = [
                { name: 'Breadth-First Search (BFS)', run: () => Algorithms.bfs(initialState, goalState) },
                { name: 'Depth-First Search (DFS)', run: () => Algorithms.dfs(initialState, goalState) },
                { name: 'Depth-Limited Search (DLS)', run: () => { 
                    let res = new SearchResult(); 
                    let start = performance.now();
                    Algorithms.dls(initialState, PuzzleEngine.getStateKey(goalState), depthLimit, res);
                    res.executionTime = performance.now() - start;
                    return res;
                }},
                { name: 'Iterative Deepening DLS (IDDLS)', run: () => Algorithms.iddls(initialState, goalState, depthLimit) },
                { name: 'Greedy Best-First Search (GBFS)', run: () => Algorithms.gbfs(initialState, goalState, heuristic) },
                { name: 'A* Search', run: () => Algorithms.astar(initialState, goalState, heuristic) }
            ];

            algorithmsToRun.forEach(algo => {
                const res = algo.run();
                const tr = document.createElement('tr');
                
                const foundText = res.solutionFound ? `<span class="badge bg-success">Yes</span>` : `<span class="badge bg-danger">No</span>`;
                const moveCount = res.solutionFound ? res.path.length : '-';

                tr.innerHTML = `
                    <td class="fw-bold text-start">${algo.name}</td>
                    <td>${foundText}</td>
                    <td>${res.nodesGenerated.toLocaleString()}</td>
                    <td>${res.nodesExpanded.toLocaleString()}</td>
                    <td>${moveCount}</td>
                    <td>${res.executionTime.toFixed(2)}</td>
                `;
                tbody.appendChild(tr);
            });

            // Reset button state
            btnCompare.disabled = false;
            btnCompare.textContent = '🏁 Race All Algorithms';
        }, 100);
    });
});