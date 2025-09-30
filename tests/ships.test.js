import { Ship } from "../src/ships";

const mockShip = new Ship("Ship", 5);

test("increase mockShip.numberOfHits to equal 1", () => {
    mockShip.hits();
   
    expect(mockShip.numberOfHits).toBe(1); 
});

test("turn mockShip.sunk to true", () => {
    const mockHitsFn = jest.spyOn(mockShip, "hits");
    
    mockHitsFn.mockReturnValue(5);

    mockShip.isSunk();

    expect(mockShip.sunk).toBe(true);
});