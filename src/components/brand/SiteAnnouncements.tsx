import { ArrowRight, BadgeCheck, Gift, Sparkles, TreePine } from "lucide-react";
import { Link } from "react-router-dom";
import { PROTEIN_OFFERS } from "@/lib/thv-data";

const BENEFITS = [
  "Outright Food Investment: 10% cashback at settlement",
  "Plan B Savings: 10% cashback at settlement",
  "6-month Outright Savings: 30% interest",
  "12-month Plan B: 45% interest",
];

export function SiteAnnouncements() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3 rounded-md border border-holiday-border/60 bg-holiday-surface/70 px-4 py-3 text-center">
        <TreePine aria-hidden="true" className="h-5 w-5 shrink-0 text-holiday-green" />
        <p className="font-display text-sm font-semibold text-holiday-red sm:text-base">
          Merry Christmas in Advance!
        </p>
        <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
      </div>

      <section aria-labelledby="benefit-update-title" className="mt-4 glass rounded-3xl border border-gold/30 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold">
          <Gift className="h-4 w-4" /> Announcement
        </div>
        <h2 id="benefit-update-title" className="mt-1 font-display text-2xl text-gradient-gold">
          New Benefit Update
        </h2>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex gap-2">
              <BadgeCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {benefit}
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-gold/20 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-lg text-holiday-green">December Protein — Now Live</h3>
            <p className="text-sm text-muted-foreground">Each offer is payable in 2 installments.</p>
          </div>
          <ul className="mt-2 grid gap-x-5 md:grid-cols-3">
            {PROTEIN_OFFERS.map((offer) => (
              <li key={offer.id} className="border-t border-border/70 py-3">
                <p className="font-medium">{offer.name}</p>
                <p className="mt-1 text-sm text-gold">₦{offer.price.toLocaleString()} total</p>
                <p className="text-xs text-muted-foreground">
                  2 installments of ₦{(offer.price / offer.installments).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
          <Link
            to="/plans#december-protein"
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-holiday-green underline underline-offset-4 hover:text-holiday-red"
          >
            See payment options <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}