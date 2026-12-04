import { describe, expect, it } from "vitest";
import { PROTEIN_OFFERS } from "@/lib/thv-data";

describe("December Protein offers", () => {
  it("publishes the three requested offers at their stated prices", () => {
    expect(PROTEIN_OFFERS.map(({ name, price }) => [name, price])).toEqual([
      ["Big Goat", 100000],
      ["3 Big Broiler Chickens", 50000],
      ["7 Big Layer Chickens", 50000],
    ]);
  });

  it("sets each offer to two installments", () => {
    expect(PROTEIN_OFFERS.map(({ installments }) => installments)).toEqual([2, 2, 2]);
  });

  it("makes both installment and outright payment available for every offer", () => {
    expect(PROTEIN_OFFERS.map(({ paymentOptions }) => paymentOptions)).toEqual([
      ["installment", "outright"],
      ["installment", "outright"],
      ["installment", "outright"],
    ]);
  });
});