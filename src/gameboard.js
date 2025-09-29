class Gameboard {
    #board;
    constructor() {
        this.#board = Array.from({length: 10}, () => new Array(10).fill(false));
    }
    getBoard() {
        return this.#board;
    }
}