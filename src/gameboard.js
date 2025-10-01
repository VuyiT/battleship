import { Ship } from "./ships";

export class Gameboard {
    #board;
    constructor() {
        this._rows = 10;
        this._cols = 10;
        this.#board = Array.from({length: this._rows}, () => new Array(this._cols).fill(false));
    }

    getBoard() {
        return this.#board;
    }

    placeShip(ship, direction, start) {
        const [startX, startY] = start;

        this.#board[startX][startY] = true;

        let end = [];
        let [endX, endY] = end;

        if (direction === "vertical") {
            endX = startX;
        }
        else {
            if (direction === "horizontal") {
                endY = startY;
            }
        }

        if (ship instanceof Ship && direction === "vertical") {
            endY = ship.getLength() - startY;
            this.#board[endX][endY] = true;
        }
        else {
            if (ship instanceof Ship && direction === "horizontal") {
                endX = ship.getLength() - startX;
                this.#board[endX][endY] = true;
            }
        }
    }
}