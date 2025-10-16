export class Ship {
    #name;
    #length;
    constructor(name, length) {
        this.#name = name;
        this.#length = length;
        this.numberOfHits = 0;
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
        ++this.numberOfHits;
    }

    isSunk() {
        return this.numberOfHits >= this.#length;
    }
}