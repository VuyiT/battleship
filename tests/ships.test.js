import { Ship } from "../src/ships";

const mockShip = new Ship("Ship", 5);

test("increase mockShip.numberOfHits to equal 1", () => {
    mockShip.hits();
   
    expect(mockShip.numberOfHits).toBe(1); 
});