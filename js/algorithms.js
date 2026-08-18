// Standardized API contract for all algorithms
class SearchResult {
    constructor() {
        this.solutionFound = false;
        this.path = [];             // The sequence of moves to the goal
        this.nodesGenerated = 0;
        this.nodesExpanded = 0;
        this.maxDepth = 0;
        this.executionTime = 0;     // In milliseconds
        this.trace = [];            // Logs every step for the UI Visualizer
    }
}

class Algorithms {
    
    // ==========================================
    // 1. DEPTH-LIMITED SEARCH (Helper for IDDLS)
    // ==========================================
    static dls(initialState, goalStateKey, limit, result) {
        const initialStateKey = PuzzleEngine.getStateKey(initialState);
        
        // Stack holds objects: { state, path, depth, visitedKeys }
        const stack = [{
            state: initialState,
            path: [], // Array of actions (e.g., ['Up', 'Left'])
            depth: 0,
            visitedKeys: new Set([initialStateKey]) // Track states on current branch
        }];

        while (stack.length > 0) {
            const currentNode = stack.pop();
            const currentStateKey = PuzzleEngine.getStateKey(currentNode.state);
            
            result.nodesExpanded++;
            if (currentNode.depth > result.maxDepth) {
                result.maxDepth = currentNode.depth;
            }

            // Log the trace for the visualizer
            result.trace.push({
                type: 'expanding',
                state: currentNode.state,
                depth: currentNode.depth
            });

            // Goal Check
            if (currentStateKey === goalStateKey) {
                result.solutionFound = true;
                result.path = currentNode.path;
                return true; // Found within limit
            }

            // Stop expanding if we hit the depth limit
            if (currentNode.depth < limit) {
                const successors = PuzzleEngine.getSuccessors(currentNode.state);
                
                // Process in reverse to maintain standard Left-to-Right tree traversal in a stack
                for (let i = successors.length - 1; i >= 0; i--) {
                    const child = successors[i];
                    
                    // FIXED: Check against state keys on the current branch (prevents infinite loops)
                    if (!currentNode.visitedKeys.has(child.stateKey)) {
                        result.nodesGenerated++;
                        
                        const newVisitedKeys = new Set(currentNode.visitedKeys);
                        newVisitedKeys.add(child.stateKey);

                        stack.push({
                            state: child.state,
                            path: [...currentNode.path, child.action],
                            depth: currentNode.depth + 1,
                            visitedKeys: newVisitedKeys
                        });
                    }
                }
            }
        }
        return false; // Not found within this depth limit
    }

    // ==========================================
    // 2. ITERATIVE DEEPENING DLS (IDDLS)
    // ==========================================
    static iddls(initialState, goalState, maxLimit = 50) {
        const result = new SearchResult();
        const startTime = performance.now();
        const goalStateKey = PuzzleEngine.getStateKey(goalState);

        // Edge case: Initial state is already the goal state
        if (PuzzleEngine.getStateKey(initialState) === goalStateKey) {
            result.solutionFound = true;
            result.executionTime = performance.now() - startTime;
            return result;
        }

        // The Iterative Deepening Loop
        for (let depthLimit = 0; depthLimit <= maxLimit; depthLimit++) {
            
            // Log iteration start for the visualizer
            result.trace.push({
                type: 'iteration_start',
                limit: depthLimit
            });

            const found = this.dls(initialState, goalStateKey, depthLimit, result);
            
            if (found) {
                break;
            }
        }

        result.executionTime = performance.now() - startTime;
        return result;
    }

    // ==========================================
    // 3. BREADTH-FIRST SEARCH (BFS)
    // ==========================================
    static bfs(initialState, goalState) {
        const result = new SearchResult();
        const startTime = performance.now();
        const goalStateKey = PuzzleEngine.getStateKey(goalState);
        
        const queue = [{ state: initialState, path: [], depth: 0 }];
        const explored = new Set();
        explored.add(PuzzleEngine.getStateKey(initialState));

        while (queue.length > 0) {
            const currentNode = queue.shift();
            result.nodesExpanded++;

            if (result.nodesExpanded > 40000) {
                console.warn("BFS hit safety limit!");
                result.executionTime = performance.now() - startTime;
                return result; 
            }

            if (currentNode.depth > result.maxDepth) {
                result.maxDepth = currentNode.depth;
            }

            if (PuzzleEngine.getStateKey(currentNode.state) === goalStateKey) {
                result.solutionFound = true;
                result.path = currentNode.path;
                result.executionTime = performance.now() - startTime;
                return result;
            }

            const successors = PuzzleEngine.getSuccessors(currentNode.state);
            for (let child of successors) {
                if (!explored.has(child.stateKey)) {
                    explored.add(child.stateKey);
                    result.nodesGenerated++;
                    
                    queue.push({
                        state: child.state,
                        path: [...currentNode.path, child.action],
                        depth: currentNode.depth + 1
                    });
                }
            }
        }

        result.executionTime = performance.now() - startTime;
        return result; 
    }

    // ==========================================
    // 4. DEPTH-FIRST SEARCH (DFS)
    // ==========================================
    static dfs(initialState, goalState) {
        const result = new SearchResult();
        const startTime = performance.now();
        const goalStateKey = PuzzleEngine.getStateKey(goalState);
        
        const stack = [{ state: initialState, path: [], depth: 0 }];
        const explored = new Set();
        explored.add(PuzzleEngine.getStateKey(initialState));

        while (stack.length > 0) {
            const currentNode = stack.pop(); 
            result.nodesExpanded++;

            if (result.nodesExpanded > 40000) {
                console.warn("DFS hit safety limit!");
                result.executionTime = performance.now() - startTime;
                return result; 
            }

            if (currentNode.depth > result.maxDepth) {
                result.maxDepth = currentNode.depth;
            }

            if (PuzzleEngine.getStateKey(currentNode.state) === goalStateKey) {
                result.solutionFound = true;
                result.path = currentNode.path;
                result.executionTime = performance.now() - startTime;
                return result;
            }

            const successors = PuzzleEngine.getSuccessors(currentNode.state);
            for (let i = successors.length - 1; i >= 0; i--) {
                const child = successors[i];
                if (!explored.has(child.stateKey)) {
                    explored.add(child.stateKey);
                    result.nodesGenerated++;
                    
                    stack.push({
                        state: child.state,
                        path: [...currentNode.path, child.action],
                        depth: currentNode.depth + 1
                    });
                }
            }
        }
        result.executionTime = performance.now() - startTime;
        return result; 
    }

    // ==========================================
    // 5. GREEDY BEST-FIRST SEARCH (GBFS)
    // ==========================================
    static gbfs(initialState, goalState, heuristicType) {
        const result = new SearchResult();
        const startTime = performance.now();
        const goalStateKey = PuzzleEngine.getStateKey(goalState);
        
        const getH = (state) => heuristicType === 'manhattan' 
            ? Heuristics.manhattanDistance(state, goalState) 
            : Heuristics.misplacedTiles(state, goalState);

        const queue = [{ state: initialState, path: [], depth: 0, h: getH(initialState) }];
        const explored = new Set();
        explored.add(PuzzleEngine.getStateKey(initialState));

        while (queue.length > 0) {
            queue.sort((a, b) => a.h - b.h);
            const currentNode = queue.shift();
            result.nodesExpanded++;

            if (currentNode.depth > result.maxDepth) {
                result.maxDepth = currentNode.depth;
            }

            if (PuzzleEngine.getStateKey(currentNode.state) === goalStateKey) {
                result.solutionFound = true;
                result.path = currentNode.path;
                result.executionTime = performance.now() - startTime;
                return result;
            }

            const successors = PuzzleEngine.getSuccessors(currentNode.state);
            for (let child of successors) {
                if (!explored.has(child.stateKey)) {
                    explored.add(child.stateKey);
                    result.nodesGenerated++;
                    
                    queue.push({
                        state: child.state,
                        path: [...currentNode.path, child.action],
                        depth: currentNode.depth + 1,
                        h: getH(child.state)
                    });
                }
            }
        }
        result.executionTime = performance.now() - startTime;
        return result;
    }

    // ==========================================
    // 6. A* SEARCH
    // ==========================================
    static astar(initialState, goalState, heuristicType) {
        const result = new SearchResult();
        const startTime = performance.now();
        const goalStateKey = PuzzleEngine.getStateKey(goalState);
        
        const getH = (state) => heuristicType === 'manhattan' 
            ? Heuristics.manhattanDistance(state, goalState) 
            : Heuristics.misplacedTiles(state, goalState);

        const queue = [{ state: initialState, path: [], depth: 0, f: getH(initialState) }];
        const costs = new Map(); 
        costs.set(PuzzleEngine.getStateKey(initialState), 0);

        while (queue.length > 0) {
            queue.sort((a, b) => a.f - b.f);
            const currentNode = queue.shift();
            result.nodesExpanded++;

            if (currentNode.depth > result.maxDepth) {
                result.maxDepth = currentNode.depth;
            }

            if (PuzzleEngine.getStateKey(currentNode.state) === goalStateKey) {
                result.solutionFound = true;
                result.path = currentNode.path;
                result.executionTime = performance.now() - startTime;
                return result;
            }

            const successors = PuzzleEngine.getSuccessors(currentNode.state);
            for (let child of successors) {
                const newCost = currentNode.depth + 1; 
                
                if (!costs.has(child.stateKey) || newCost < costs.get(child.stateKey)) {
                    costs.set(child.stateKey, newCost);
                    result.nodesGenerated++;
                    
                    const h = getH(child.state);
                    queue.push({
                        state: child.state,
                        path: [...currentNode.path, child.action],
                        depth: newCost,
                        f: newCost + h 
                    });
                }
            }
        }
        result.executionTime = performance.now() - startTime;
        return result;
    }
}