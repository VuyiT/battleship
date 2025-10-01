export class Gameboard {
    constructor() {
        this._rows = 10;
        this._cols = 10;
        this._board = Array.from({length: this._rows}, () => new Array(this._cols).fill(false));
    }
}