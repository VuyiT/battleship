import { carrier } from "../src/ships";

test("this.numberOfHits of carrier will increase by 1", () => {
    expect(carrier.hits()).toBe(1);
});
