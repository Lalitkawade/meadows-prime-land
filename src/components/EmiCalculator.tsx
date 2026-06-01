import { useMemo, useState } from "react";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function EmiCalculator({ open, onClose }: Props) {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(20);
  const [unit, setUnit] = useState<"Yr" | "Mo">("Yr");

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const months = unit === "Yr" ? tenure * 12 : tenure;
    const r = rate / 12 / 100;
    if (!amount || !r || !months) return { emi: 0, totalInterest: 0, totalPayment: 0 };
    const e = (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = e * months;
    return { emi: e, totalInterest: total - amount, totalPayment: total };
  }, [amount, rate, tenure, unit]);

  if (!open) return null;

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        className="bg-card rounded-2xl shadow-luxury max-w-lg w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-primary text-primary-foreground rounded-t-2xl">
          <h3 className="font-display text-2xl">EMI Calculator</h3>
          <button onClick={onClose} aria-label="Close" className="hover:text-gold">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <Field label="Loan Amount" prefix="₹">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm"
            />
          </Field>
          <Field label="Interest Rate" prefix="%">
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm"
            />
          </Field>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Loan Tenure</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="flex-1 px-3 py-2.5 rounded-md border border-input bg-background text-sm"
              />
              <div className="flex rounded-md overflow-hidden border border-input">
                {(["Yr", "Mo"] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`px-4 text-sm font-medium ${unit === u ? "bg-primary text-primary-foreground" : "bg-background text-foreground"}`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border">
            <Stat label="Loan EMI" value={`₹${fmt(emi)}`} />
            <Stat label="Total Interest" value={`₹${fmt(totalInterest)}`} />
            <Stat label="Total Payment" value={`₹${fmt(totalPayment)}`} />
          </div>

          <button onClick={onClose} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-md font-medium">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, prefix, children }: { label: string; prefix: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground mb-1.5 block">{label}</label>
      <div className="flex">
        <span className="inline-flex items-center justify-center w-11 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">{prefix}</span>
        <div className="flex-1 [&>input]:rounded-l-none">{children}</div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center bg-muted/40 rounded-lg p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-display text-lg text-primary mt-1">{value}</div>
    </div>
  );
}
