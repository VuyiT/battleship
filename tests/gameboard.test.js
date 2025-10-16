import { Gameboard } from "../src/gameboard";
import { Ship } from "../src/ships";

describe("Board and Ship Interaction", () => {
    let mockBoard;
    let mockShip;

    beforeEach(() => {
        mockBoard = new Gameboard();
        mockShip = new Ship("mockShip", 5);
    });

    test("change [0, 0] to obj on the board", () => {
    mockBoard.placeShip(mockShip, "vertical", [0, 0]);

    expect(mockBoard.getBoard()[0][0]).toBe(mockShip);
});

test("change [0, 4] to obj on the board", () => {
    mockBoard.placeShip(mockShip, "vertical", [0, 0]);

    expect(mockBoard.getBoard()[0][4]).toBe(mockShip);
});

test("change [4, 0] to obj on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[4][0]).toBe(mockShip);
});

test("change [3, 0] to obj on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[3][0]).toBe(mockShip);
});

test("expect [6, 0] to remain false on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[6][0]).toBe(false);
});

test("expect [3, 1] to remain false on the board", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);

    expect(mockBoard.getBoard()[3][1]).toBe(false);
});

// receiveAttack tests
test("calling receiveAttack on [4, 3] will return 'hit'", () => {
    mockBoard.placeShip(mockShip, "horizontal", [3, 3]);

    expect(mockBoard.receiveAttack([4, 3])).toBe("Hit!");
});

test("calling receiveAttack on [4, 4] will return 'missed'", () => {
    mockBoard.placeShip(mockShip, "horizontal", [3, 3]);

    expect(mockBoard.receiveAttack([4, 4])).toBe("Missed!");
});

test("mockShip.numberOfHits will be 1", () => {
    mockBoard.placeShip(mockShip, "horizontal", [3, 3]);

    mockBoard.receiveAttack([3, 3]);

    expect(mockShip.numberOfHits).toBe(1);
});

test("calling receiveAttack on [0, 0] will return 'Hit and Sunk!'", () => {
    mockBoard.placeShip(mockShip, "horizontal", [0, 0]);
    const mockHitsFn = jest.spyOn(mockShip, "isSunk");
    
    mockHitsFn.mockReturnValue(5);

    expect(mockBoard.receiveAttack([0, 0])).toBe("Hit and Sunk!");
});
});