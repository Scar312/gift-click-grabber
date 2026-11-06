import { addMonths } from "date-fns";
import { RANKS } from "@/lib/thv-data";

/** Settlement-month selection is available only for food reward rank plans. */
export function isFoodRewardRankPlan(planId?: string): boolean {
  return RANKS.some((rank) => rank.id === planId);
}

/**
 * Earliest settlement month a member can pick: the month 11 months after
 * their balance was activated, returned as the first day of that month.
 */
export function settlementEligibleMonth(balanceActivatedAt: string | Date): Date {
  const activated = typeof balanceActivatedAt === "string" ? new Date(balanceActivatedAt) : balanceActivatedAt;
  const due = addMonths(activated, 11);
  return new Date(due.getFullYear(), due.getMonth(), 1);
}
