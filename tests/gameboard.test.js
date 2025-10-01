import { Gameboard } from "../src/gameboard";


const mockBoard = new Gameboard();

test("change [0, 0] to true on the board", () => {
    expect(mockBoard.placeShip([0, 0])).toBe(true);
})