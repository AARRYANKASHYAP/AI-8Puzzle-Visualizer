class PuzzleEngine {
    
    // Converts a string like "2 8 3 1 6 4 7 0 5" into an array [2, 8, 3, 1, 6, 4, 7, 0, 5]
    static parseState(stateStr) {
        return stateStr.trim().split(/\s+/).map(Number);
    }

    // Creates a unique string key for a state to be used in Explored (Closed) Lists
    static getStateKey(stateArr) {
        return stateArr.join(',');
    }

    // Locates the index of the blank space (0)
    static getBlankIndex(stateArr) {
        return stateArr.indexOf(0);
    }

    // Generates all valid moves (Up, Down, Left, Right) from the current state
    static getSuccessors(stateArr) {
        const successors = [];
        const blankIdx = this.getBlankIndex(stateArr);
        
        // Calculate 2D row and column from 1D index
        const row = Math.floor(blankIdx / 3);
        const col = Math.floor(blankIdx % 3);

        const moves = [
            { dr: -1, dc: 0, action: 'Up' },
            { dr: 1, dc: 0, action: 'Down' },
            { dr: 0, dc: -1, action: 'Left' },
            { dr: 0, dc: 1, action: 'Right' }
        ];

        for (let { dr, dc, action } of moves) {
            const newRow = row + dr;
            const newCol = col + dc;

            // Check if the move stays within the 3x3 grid boundaries
            if (newRow >= 0 && newRow < 3 && newCol >= 0 && newCol < 3) {
                const newBlankIdx = newRow * 3 + newCol;
                const newState = [...stateArr];
                
                // Swap the blank tile with the adjacent tile
                [newState[blankIdx], newState[newBlankIdx]] = [newState[newBlankIdx], newState[blankIdx]];
                
                successors.push({
                    state: newState,
                    action: action,
                    stateKey: this.getStateKey(newState)
                });
            }
        }
        return successors;
    }

    // Checks if a generated puzzle is mathematically solvable using inversion counting
    static isSolvable(stateArr) {
        let inversions = 0;
        const tiles = stateArr.filter(t => t !== 0); // Ignore the blank tile
        
        for (let i = 0; i < tiles.length - 1; i++) {
            for (let j = i + 1; j < tiles.length; j++) {
                if (tiles[i] > tiles[j]) {
                    inversions++;
                }
            }
        }
        // In a 3x3 grid, an even number of inversions means it is solvable
        return inversions % 2 === 0;
    }

    // Generates a random, mathematically valid puzzle layout
    static generateRandomSolvable() {
        let state;
        do {
            state = [0, 1, 2, 3, 4, 5, 6, 7, 8];
            // Fisher-Yates shuffle
            for (let i = state.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [state[i], state[j]] = [state[j], state[i]];
            }
        } while (!this.isSolvable(state));
        
        return state.join(' ');
    }
}