import { describe, expect, it } from "vitest";
import { isFoodRewardRankPlan, settlementEligibleMonth } from "@/lib/settlement";

describe("isFoodRewardRankPlan", () => {
  it("allows settlement selection for food reward ranks only", () => {
    expect(isFoodRewardRankPlan("master")).toBe(true);
    expect(isFoodRewardRankPlan("chief")).toBe(true);
    expect(isFoodRewardRankPlan("odogwu")).toBe(true);
    expect(isFoodRewardRankPlan("ijele")).toBe(true);
    expect(isFoodRewardRankPlan("plan-a-installment")).toBe(false);
    expect(isFoodRewardRankPlan("plan-b-outright")).toBe(false);
    expect(isFoodRewardRankPlan(undefined)).toBe(false);
  });
});

describe("settlementEligibleMonth", () => {
  it("is the first day of the month 11 months after balance activation", () => {
    const eligible = settlementEligibleMonth("2025-11-02T10:30:00Z");
    expect(eligible.getFullYear()).toBe(2026);
    expect(eligible.getMonth()).toBe(9); // October 2026
    expect(eligible.getDate()).toBe(1);
  });

  it("works for activations late in a month", () => {
    const eligible = settlementEligibleMonth("2025-01-25T00:00:00Z");
    expect(eligible.getFullYear()).toBe(2025);
    expect(eligible.getMonth()).toBe(11); // December 2025
    expect(eligible.getDate()).toBe(1);
  });
});
