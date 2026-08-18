class Visualizer {
    static state = {
        trace: [],
        currentIndex: 0,
        timer: null,
        isPlaying: false,
        speed: 500
    };

    // Updates the 3x3 grid on the screen
    static updateBoard(stateArr) {
        for (let i = 0; i < 9; i++) {
            const tile = document.getElementById(`tile-${i}`);
            if (stateArr[i] === 0) {
                tile.textContent = '';
                tile.classList.add('empty-tile');
            } else {
                tile.textContent = stateArr[i];
                tile.classList.remove('empty-tile');
            }
        }
    }

    // Updates the statistics panel
    static updateStats(result) {
        document.getElementById('stat-generated').textContent = result.nodesGenerated;
        document.getElementById('stat-expanded').textContent = result.nodesExpanded;
        document.getElementById('stat-depth').textContent = result.maxDepth;
        document.getElementById('stat-time').textContent = result.executionTime.toFixed(2) + ' ms';
    }

    // Loads a new trace into the visualizer
    static loadTrace(trace) {
        this.pause();
        this.state.trace = trace;
        this.state.currentIndex = 0;
    }

    // Renders the specific frame of the search process
    static renderFrame(index) {
        if (index < 0 || index >= this.state.trace.length) return;
        
        const frame = this.state.trace[index];
        if (frame.type === 'expanding' || frame.type === 'solution') {
            this.updateBoard(frame.state);
        }
    }

    // Button Actions
    static play(onComplete) {
        if (this.state.isPlaying) return;
        this.state.isPlaying = true;

        this.state.timer = setInterval(() => {
            if (this.state.currentIndex >= this.state.trace.length - 1) {
                this.pause();
                if(onComplete) onComplete();
                return;
            }
            this.state.currentIndex++;
            this.renderFrame(this.state.currentIndex);
        }, this.state.speed);
    }

    static pause() {
        this.state.isPlaying = false;
        clearInterval(this.state.timer);
    }

    static stepNext() {
        this.pause();
        if (this.state.currentIndex < this.state.trace.length - 1) {
            this.state.currentIndex++;
            this.renderFrame(this.state.currentIndex);
        }
    }

    static stepPrev() {
        this.pause();
        if (this.state.currentIndex > 0) {
            this.state.currentIndex--;
            this.renderFrame(this.state.currentIndex);
        }
    }

    static reset(initialState) {
        this.pause();
        this.state.trace = [];
        this.state.currentIndex = 0;
        this.updateBoard(initialState);
    }
}