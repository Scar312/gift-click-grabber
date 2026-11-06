import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { SiteLayout } from "@/components/brand/SiteLayout";
import { DecemberProteinNotice } from "@/components/brand/DecemberProteinNotice";
import { useState } from "react";
import { format } from "date-fns";
import { auth, useAuth } from "@/lib/auth";
import { CopyId } from "@/components/brand/CopyId";
import { PaymentDialog, type PaymentChoice } from "@/components/brand/PaymentDialog";
import { isFoodRewardRankPlan, settlementEligibleMonth } from "@/lib/settlement";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Wallet, TrendingUp, Award, Camera, Mail, Phone, Cake, BadgeCheck, ArrowRight, CalendarIcon } from "lucide-react";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [pay, setPay] = useState<PaymentChoice | null>(null);
  const [proteinNotice, setProteinNotice] = useState(false);
  const [settleOpen, setSettleOpen] = useState(false);
  const [settleDate, setSettleDate] = useState<Date | undefined>(undefined);
  const [viewYear, setViewYear] = useState<number | undefined>(undefined);
  const [settleStatus, setSettleStatus] = useState("");

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!user.accountActivated) {
    return (
      <SiteLayout>
        <section className="mx-auto max-w-lg px-4 py-16">
          <div className="glass rounded-3xl p-8 text-center">
            <h1 className="font-display text-3xl text-gradient-gold">Activate Your Account</h1>
            <p className="mt-3 text-sm text-muted-foreground">A one-time activation payment of ₦2,500 is required before you can access your dashboard. Upload your payment proof and we'll activate your account once it's confirmed.</p>
            <div className="mt-4 text-sm">Account ID: <CopyId id={user.accountId} className="font-mono text-gold" /></div>
            <button onClick={() => setPay({ id: "activation", name: "Account Activation", price: 2500, type: "outright", kind: "activation" })} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-2.5 text-sm font-semibold text-navy-deep">Pay ₦2,500 to Activate</button>
          </div>
        </section>
        <PaymentDialog choice={pay} onClose={() => setPay(null)} />
      </SiteLayout>
    );
  }

  const initials = user.fullName.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "TH";
  const completion = [user.fullName, user.phone, user.dateOfBirth, user.avatarPath].filter(Boolean).length;
  const start = new Date(user.planUpdatedAt ?? user.createdAt);
  const due = new Date(start); due.setMonth(due.getMonth() + 11);
  const canClaim = user.balanceActive && user.accountActivated && Boolean(user.planName) && Date.now() >= due.getTime();
  const missing = [!(user.bankName && user.bankAccountNumber && user.bankAccountName) && "bank details", !user.dateOfBirth && "date of birth", !user.avatarPath && "profile photo"].filter(Boolean) as string[];
  const claim = () => {
    const msg = `Settlement claim\nAccount ID: ${user.accountId}\nPlan: ${user.planName}\nBank: ${user.bankName ?? "-"}\nAccount Number: ${user.bankAccountNumber ?? "-"}\nAccount Name: ${user.bankAccountName ?? "-"}`;
    window.location.href = `https://wa.link/0ek13k?text=${encodeURIComponent(msg)}`;
  };
  const completionPct = Math.round((completion / 4) * 100);
  const activationAt = user.balanceActivatedAt ? new Date(user.balanceActivatedAt) : null;
  const hasFoodRewardRankPlan = isFoodRewardRankPlan(user.planId);
  // Earliest selectable settlement month: the month 11 months after this member's balance activation.
  const settleEligibleMonthDate = user.balanceActivatedAt ? settlementEligibleMonth(user.balanceActivatedAt) : null;
  const settlementMonthLabel = user.settlementMonth
    ? new Date(`${user.settlementMonth.slice(0, 7)}-01T00:00:00`).toLocaleDateString(undefined, { month: "long", year: "numeric" })
    : "Not set";
  const saveSettlementMonth = async () => {
    if (!settleDate) return;
    setSettleStatus("Saving...");
    try {
      await auth.updateProfile({ fullName: user.fullName, settlementMonth: format(settleDate, "yyyy-MM") });
      setSettleStatus("Settlement month updated.");
      setTimeout(() => window.location.reload(), 700);
    } catch (error) {
      setSettleStatus(error instanceof Error ? error.message : "Could not update settlement month.");
    }
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="glass overflow-hidden rounded-3xl">
          <div className="h-24 bg-gradient-navy sm:h-28" />
          <div className="px-5 pb-7 sm:px-8">
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
                <div className="relative">
                  <div className="grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-gold/60 bg-card shadow-gold sm:h-32 sm:w-32">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={`${user.fullName} profile picture`} className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-display text-3xl text-gradient-gold">{initials}</span>
                    )}
                  </div>
                  <Link
                    to="/profile"
                    aria-label="Change profile picture"
                    className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-navy-deep shadow-gold"
                  >
                    <Camera className="h-4 w-4" />
                  </Link>
                </div>
                <div className="text-center sm:pb-2 sm:text-left">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Welcome back</div>
                  <h1 className="mt-1 font-display text-2xl sm:text-4xl">{user.fullName}</h1>
                  <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <CopyId id={user.accountId} prefix="#" className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-[11px] text-gold" />
                    <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground">
                      <BadgeCheck className="h-3.5 w-3.5 text-gold" /> {user.planName ? user.planStatus ?? "Active" : "No plan yet"}
                    </span>
                  </div>
                </div>
              </div>
              <Link to="/profile" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm text-gold hover:bg-gold/10">
                Edit Profile <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><Mail className="h-4 w-4 text-gold" /> Email</div>
                <div className="mt-1 truncate text-sm">{user.email}</div>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><Phone className="h-4 w-4 text-gold" /> Phone</div>
                <div className="mt-1 text-sm">{user.phone || "Not added"}</div>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><Cake className="h-4 w-4 text-gold" /> Date of Birth</div>
                <div className="mt-1 text-sm">{user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : "Not added"}</div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-gold/20 bg-gold/5 p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                <span>Profile completion</span><span className="text-gold">{completionPct}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-gradient-gold transition-all" style={{ width: `${completionPct}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 glass rounded-3xl border border-gold/30 p-6 sm:p-8">
          <div className="text-xs uppercase tracking-widest text-gold">Announcement</div>
          <h2 className="mt-1 font-display text-2xl text-gradient-gold">New Benefit Update</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {["Outright Food Investment: 10% cashback at settlement", "Plan B Savings: 10% cashback at settlement", "6-month Outright Savings: 30% interest", "12-month Plan B: 45% interest"].map((b) => (
              <li key={b} className="flex gap-2"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{b}</li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl border border-gold/20 bg-gold/5 p-4 text-sm">
            <strong className="text-gold">December Protein</strong> — ₦100,000 Big Goat · ₦50,000 for 3 Big Broilers · ₦50,000 for 7 Big Layers, payable in 2 installments.
            <button onClick={() => setProteinNotice(true)} className="ml-2 text-gold underline hover:text-gold/80">Pick one</button>
          </div>
          {missing.length > 0 && (
            <p className="mt-4 text-sm text-muted-foreground">Reminder: please add your {missing.join(", ")} on your <Link to="/profile" className="text-gold underline">profile</Link>.</p>
          )}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { i: Wallet, t: "Wallet Balance", v: `₦${user.walletBalance.toLocaleString()}` },
            { i: TrendingUp, t: "Active Plan", v: user.planName ?? "Not selected" },
            { i: Award, t: "Member Since", v: new Date(user.createdAt).toLocaleDateString() },
          ].map(({ i: Icon, t, v }) => (
            <div key={t} className="glass rounded-2xl p-6">
              <Icon className="h-6 w-6 text-gold" />
              <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{t}</div>
              <div className="mt-1 font-display text-2xl text-gradient-gold">{v}</div>
            </div>
          ))}
        </div>

        {hasFoodRewardRankPlan && user.balanceActive && user.balanceActivatedAt && settleEligibleMonthDate && (
          <div className="mt-8 glass rounded-3xl border border-gold/30 p-6 sm:p-8">
            <div className="text-xs uppercase tracking-widest text-gold">Settlement</div>
            <h2 className="mt-1 font-display text-2xl text-gradient-gold">Settlement Month</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Set 11 months after your balance was activated on {activationAt!.toLocaleDateString()}.
            </p>
            <div className="mt-3 font-display text-xl text-gradient-gold">{settlementMonthLabel}</div>
            {settleDate === undefined ? (
              <div className="mt-4">
                <Popover open={settleOpen} onOpenChange={(open) => {
                  if (open && viewYear === undefined) {
                    const eligibleYear = settleEligibleMonthDate?.getFullYear() ?? new Date().getFullYear();
                    setViewYear(Math.max(eligibleYear, new Date().getFullYear()));
                  }
                  setSettleOpen(open);
                }}>
                  <PopoverTrigger asChild>
                    <button className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-2.5 text-sm font-semibold text-gold hover:bg-gold/10">
                      <CalendarIcon className="h-4 w-4" /> Pick Settlement Month
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4" align="start">
                    <div className="pointer-events-auto w-64">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          aria-label="Previous year"
                          onClick={() => setViewYear((y) => (y ?? new Date().getFullYear()) - 1)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground hover:bg-gold/10 hover:text-gold"
                        >
                          ‹
                        </button>
                        <div className="font-display text-lg">{viewYear ?? new Date().getFullYear()}</div>
                        <button
                          type="button"
                          aria-label="Next year"
                          onClick={() => setViewYear((y) => (y ?? new Date().getFullYear()) + 1)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground hover:bg-gold/10 hover:text-gold"
                        >
                          ›
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {MONTH_NAMES.map((name, index) => {
                          const month = new Date(viewYear ?? new Date().getFullYear(), index, 1);
                          const disabled = settleEligibleMonthDate ? month < settleEligibleMonthDate : false;
                          return (
                            <button
                              key={name}
                              type="button"
                              disabled={disabled}
                              onClick={() => { setSettleDate(month); setSettleOpen(false); }}
                              className="rounded-lg border border-border px-2 py-2 text-sm enabled:hover:border-gold/60 enabled:hover:bg-gold/10 enabled:hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
                {settleEligibleMonthDate && (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Your earliest settlement month is {settleEligibleMonthDate.toLocaleDateString(undefined, { month: "long", year: "numeric" })} — earlier months stay disabled until your 11-month period ends.
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm text-gold">
                  {format(settleDate!, "MMMM yyyy")}
                </div>
                <button onClick={saveSettlementMonth} className="rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-navy-deep">Save</button>
                <button onClick={() => { setSettleDate(undefined); setSettleStatus(""); }} className="rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground">Cancel</button>
              </div>
            )}
            {settleStatus && <p className="mt-3 text-sm text-muted-foreground">{settleStatus}</p>}
          </div>
        )}

        <div className="mt-8 glass rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl">{user.planName ? "Your Plan" : "Get Started"}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {user.planName
              ? `${user.planName} · ${user.planType === "installment" ? "Installment" : "Outright"} · ${user.planStatus ?? "Active"}`
              : "Choose your rank or savings plan to begin your treasure hunt."}
          </p>
          <Link to="/plans" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-2.5 text-sm font-semibold text-navy-deep">
            {user.planName ? "Change or Add Plan" : "Browse Plans"}
          </Link>
          {canClaim && (
            <button onClick={claim} className="ml-3 mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-2.5 text-sm font-semibold text-gold hover:bg-gold/10">Claim Settlement</button>
          )}
        </div>
      </section>
      <DecemberProteinNotice open={proteinNotice} onClose={() => setProteinNotice(false)} />
    </SiteLayout>
  );
}
