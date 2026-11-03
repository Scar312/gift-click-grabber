import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CalendarClock, Gift } from "lucide-react";

export function DecemberProteinNotice({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-3xl border-gold/30 bg-card text-foreground sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 ring-1 ring-gold/30">
            <Gift className="h-6 w-6 text-gold" />
          </div>
          <DialogTitle className="text-center font-display text-2xl text-gradient-gold">
            Coming Soon — December 1
          </DialogTitle>
          <DialogDescription className="text-center text-sm leading-relaxed text-muted-foreground">
            Thank you for your interest in our December Protein packages. This special
            offer officially opens for selection on <span className="font-semibold text-gold">December 1</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-2xl border border-gold/20 bg-gold/5 p-4 text-sm leading-relaxed text-foreground/90">
          <p>
            We kindly ask for your patience until then. Full payment details, the two-installment
            schedule and enrollment instructions will be published on this page the moment the
            offer goes live.
          </p>
          <p className="mt-3">
            In the meantime, our Food Reward Ranks and Cash Savings Plans remain open — you are
            welcome to select one of those today.
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-gold">
          <CalendarClock className="h-4 w-4" /> Opens December 1
        </div>
      </DialogContent>
    </Dialog>
  );
}
