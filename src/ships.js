export class Ship {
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

    getLength() {
        return this.#length;
    }

    getName() {
        return this.#name;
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