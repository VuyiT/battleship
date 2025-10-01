import { Gameboard } from "../src/gameboard";


const mockBoardConstructor = new Gameboard();
const mockBoard = mockBoardConstructor.getBoard();

test("change [0, 0] to true on the board", () => {
    expect(mockBoard.placeShip([0, 0])).toBe(true);
})