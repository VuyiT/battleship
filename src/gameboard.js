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
        const rowDirectionVector = [-1, 0, 1, 0, 1, 0, 1, 0, 1, 0];
        const colDirectionVector = [0, 1, 0, 1, 0, 1, 0, 1, 0, -1];

        const isValid = (row, col) => {
            if (row < 0 || col < 0 || row >= this._rows || col >= this._cols) {
                return false;
            }
            if (this.#board[row][col] === true) return false;
            return true;
        }

        const [startX, startY] = start;

        let end = [];
        let [endX, endY] = end;

        let q = [];
        q.push([startX, startY]);
        this.#board[startX][startY] = ship;

        while (q.length !== 0) {
            let currentCell = q[0];
            let [currentCellX, currentCellY] = currentCell;
            q.shift();

            if (ship instanceof Ship && direction === "vertical") {
                endX = startX;

                endY = startY + (ship.getLength() - 1);

                if (currentCellX === endX && currentCellY === endY) return ship;
            
                for (let i = startY; i <= endY; i++) { 
                    let adjX = startX;
                    let adjY = currentCellY + colDirectionVector[i];
                    
                    if (isValid(adjX, adjY)) {
                        q.push([adjX, adjY]);
                        this.#board[adjX][adjY] = ship;
                    }
                }
            }
            else {
                if (ship instanceof Ship && direction === "horizontal") {
                    endY = startY;

                    endX = startX + (ship.getLength() - 1);

                    if (currentCellX === endX && currentCellY === endY) return ship;

                    for (let i = startX; i <= endX; i++) {
                        let adjX = currentCellX + rowDirectionVector[i];
                        let adjY = startY;

                        if (isValid(adjX, adjY)) {
                            q.push([adjX, adjY]);
                            this.#board[adjX][adjY] = ship;
                        }
                    }
                }
            }
        }
    }

    receiveAttack(target) {
        let [targetX, targetY] = target;
        let targetContent = this.#board[targetX][targetY];

        if (targetContent instanceof Ship) {
            const shipOnLocation = targetContent;
            shipOnLocation.hits();
            this.#board[targetX][targetY] = "HIT";
            
            if (shipOnLocation.isSunk()) {
                return "Hit and Sunk!";
            }
            return "Hit!";
        }
        else {
            this.#board[targetX][targetY] = "MISSED";
            return "Missed!";
        }
    }
}