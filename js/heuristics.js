class Heuristics {
    // 1. Misplaced Tiles: Counts how many tiles are not in their goal position
    static misplacedTiles(currentState, goalState) {
        let count = 0;
        for (let i = 0; i < 9; i++) {
            // We do not count the blank space (0) as a misplaced tile
            if (currentState[i] !== 0 && currentState[i] !== goalState[i]) {
                count++;
            }
        }
        return count;
    }

    // 2. Manhattan Distance: Calculates the total grid distance each tile is from its goal
    static manhattanDistance(currentState, goalState) {
        let distance = 0;
        for (let i = 0; i < 9; i++) {
            const tile = currentState[i];
            if (tile !== 0) {
                // Find current 2D coordinates
                const currentRow = Math.floor(i / 3);
                const currentCol = i % 3;
                
                // Find goal 2D coordinates
                const goalIndex = goalState.indexOf(tile);
                const goalRow = Math.floor(goalIndex / 3);
                const goalCol = goalIndex % 3;
                
                // Calculate absolute distance
                distance += Math.abs(currentRow - goalRow) + Math.abs(currentCol - goalCol);
            }
        }
        return distance;
    }
}