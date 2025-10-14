import { Gameboard } from "../src/gameboard";
import { Ship } from "../src/ships";


const mockBoard = new Gameboard();
const mockShip = new Ship("mockShip", 5);

test("change [0, 0] to true on the board", () => {
    mockBoard.placeShip(mockBoard, "vertical", [0, 0]);

    expect(mockBoard.getBoard()[0][0]).toBe(true);
});

test("change [0, 5] to true on the board", () => {
    mockBoard.placeShip(mockShip, "vertical", [0, 0]);

    expect(mockBoard.getBoard()[0][5]).toBe(true);
});

test("change [5, 0] to true on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[5][0]).toBe(true);
});

test("change [3, 0] to true on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[3][0]).toBe(true);
});