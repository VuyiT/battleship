class Gameboard {
    #board;
    constructor() {
        this.rows = 10;
        this.cols = 10;
        this.#board = Array.from({length: this.rows}, () => new Array(this.cols).fill(false));
    }

    getBoard() {
        return this.#board;
    }
}