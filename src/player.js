import { Gameboard } from "./gameboard";

export class Player {
    #gameBoard;
    constructor(type) {
        this.type = type;
        this.#gameBoard = new Gameboard();
    }

    getGameBoard() {
        return this.#gameBoard;
    }
}