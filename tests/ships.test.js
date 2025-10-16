import { Ship } from "../src/ships";

const mockShip = new Ship("Ship", 5);

test("increase mockShip.numberOfHits to equal 1", () => {
    mockShip.hits();
   
    expect(mockShip.numberOfHits).toBe(1); 
});

test("The ship sinks when the hit count is equal to its length", () => {
    mockShip.hits();
    mockShip.hits();
    mockShip.hits();
    mockShip.hits();
    mockShip.hits();

    expect(mockShip.isSunk()).toBe(true);
});