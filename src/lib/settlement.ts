import { addMonths } from "date-fns";

/**
 * Earliest settlement month a member can pick: the month 11 months after
 * their balance was activated, returned as the first day of that month.
 */
export function settlementEligibleMonth(balanceActivatedAt: string | Date): Date {
  const activated = typeof balanceActivatedAt === "string" ? new Date(balanceActivatedAt) : balanceActivatedAt;
  const due = addMonths(activated, 11);
  return new Date(due.getFullYear(), due.getMonth(), 1);
}
