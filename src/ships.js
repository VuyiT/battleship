class Ship {
    #name;
    #length;
    constructor(name, length) {
        this.#name = name;
        this.#length = length;
        this.numberOfHits = 0;
        this.sunk = false;
    }

    getNameAndLength() {
        return [this.#name, this.#length]
    }

    hits() {
        const hitsScore = this.numberOfHits++;
        return hitsScore;
    }

    isSunk() {
        if (this.#length === this.hits()) {
            this.sunk = true;
            return true;
        }
        this.sunk = false;
        return false;
    }
}

const carrier = new Ship("Carrier", 5);
const battleship = new Ship("Battleship", 4);
const destroyer = new Ship("Destroyer", 3);
const submarine = new Ship("Sub-Marine", 3);
const patrolboat = new Ship ("Patrol-Boat", 2);

export { carrier, battleship, destroyer, submarine, patrolboat };
carrier.hits();