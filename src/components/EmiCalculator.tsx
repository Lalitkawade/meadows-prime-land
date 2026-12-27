import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const UNITS = [
  { key: "acre", label: "Acre", sqft: 43560 },
  { key: "guntha", label: "Guntha", sqft: 1089 },
  { key: "sqft", label: "Square Feet", sqft: 1 },
  { key: "sqm", label: "Square Meter", sqft: 10.7639104167 },
  { key: "sqyard", label: "Square Yard (Gaj)", sqft: 9 },
  { key: "hectare", label: "Hectare", sqft: 107639.104167 },
  { key: "are", label: "Are (R)", sqft: 1076.39104167 },
];

export function EmiCalculator({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl bg-card border-border rounded-xl p-6 sm:p-7">
        <DialogHeader className="text-left pb-2">
          <span className="text-[10px] uppercase tracking-[0.28em] text-gold font-semibold">
            Planning Tools
          </span>
          <DialogTitle className="font-display text-3xl text-primary font-medium">
            Land &amp; EMI Calculator
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Compare land pricing across Indian units or estimate your monthly loan repayment.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="units" className="mt-2">
          <TabsList className="grid w-full grid-cols-2 bg-secondary p-1 rounded-lg">
            <TabsTrigger
              value="units"
              className="rounded-md text-xs uppercase tracking-[0.14em] font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Price per Unit
            </TabsTrigger>
            <TabsTrigger
              value="emi"
              className="rounded-md text-xs uppercase tracking-[0.14em] font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              EMI Estimator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="units" className="mt-5">
            <PricePerUnitCalculator />
          </TabsContent>

          <TabsContent value="emi" className="mt-5">
            <LoanEmiEstimator />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

export function PricePerUnitCalculator() {
  const [price, setPrice] = useState<number>(2000000);
  const [unitKey, setUnitKey] = useState<string>("acre");

  const selectedUnit = UNITS.find((u) => u.key === unitKey) ?? UNITS[0];

  const pricePerSqFt = useMemo(() => {
    if (!price || price <= 0) return 0;
    return price / selectedUnit.sqft;
  }, [price, selectedUnit]);

  const values = useMemo(
    () =>
      UNITS.map((u) => ({
        ...u,
        price: pricePerSqFt * u.sqft,
      })),
    [pricePerSqFt],
  );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2 block">
            Price (₹)
          </Label>
          <Input
            type="number"
            min={0}
            value={price || ""}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            placeholder="e.g. 2000000"
            className="h-11 rounded-lg"
          />
          <p className="mt-1.5 text-xs font-medium text-primary tabular-nums">
            {price > 0 ? `${formatPrice(price)} per ${selectedUnit.label}` : "Enter a valid price"}
          </p>
        </div>

        <div>
          <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2 block">
            Unit
          </Label>
          <Select value={unitKey} onValueChange={setUnitKey}>
            <SelectTrigger className="h-11 rounded-lg">
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              {UNITS.map((u) => (
                <SelectItem key={u.key} value={u.key}>
                  {u.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3 font-medium">
        Equivalent Price
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {values.map((u) => (
          <div
            key={u.key}
            className={`rounded-lg border p-3.5 text-center transition-colors ${
              u.key === unitKey
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-secondary/50 border-border hover:border-gold/40"
            }`}
          >
            <div
              className={`text-[10px] uppercase tracking-[0.14em] font-medium ${
                u.key === unitKey ? "text-gold" : "text-muted-foreground"
              }`}
            >
              {u.label}
            </div>
            <div className="font-display text-xl font-semibold mt-1 tabular-nums">
              {price > 0 ? formatPrice(u.price) : "—"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoanEmiEstimator() {
  const [principal, setPrincipal] = useState<number>(2500000);
  const [rate, setRate] = useState<number>(9.25);
  const [years, setYears] = useState<number>(10);

  const result = useMemo(() => {
    const p = Math.max(0, principal);
    const r = Math.max(0, rate) / 12 / 100;
    const n = Math.max(1, Math.round(years * 12));
    if (p === 0) return { emi: 0, totalPayment: 0, totalInterest: 0 };
    if (r === 0) {
      const emi = p / n;
      return { emi, totalPayment: p, totalInterest: 0 };
    }
    const factor = Math.pow(1 + r, n);
    const emi = (p * r * factor) / (factor - 1);
    const totalPayment = emi * n;
    return { emi, totalPayment, totalInterest: totalPayment - p };
  }, [principal, rate, years]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2 block">
            Loan Amount (₹)
          </Label>
          <Input
            type="number"
            min={0}
            value={principal || ""}
            onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
            className="h-11 rounded-lg"
          />
          <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
            {principal > 0 ? formatPrice(principal) : "—"}
          </p>
        </div>

        <div>
          <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2 block">
            Interest Rate (% p.a.)
          </Label>
          <Input
            type="number"
            min={0}
            max={30}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="h-11 rounded-lg"
          />
        </div>

        <div>
          <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2 block">
            Tenure (Years)
          </Label>
          <Input
            type="number"
            min={1}
            max={30}
            value={years}
            onChange={(e) => setYears(Math.min(30, Math.max(1, Number(e.target.value) || 1)))}
            className="h-11 rounded-lg"
          />
        </div>
      </div>

      <div className="rounded-xl bg-primary text-primary-foreground p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gold/25">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-gold font-semibold">
            Estimated Monthly EMI
          </p>
          <p className="font-display text-4xl font-semibold mt-1 tabular-nums">
            {formatPrice(Math.round(result.emi))}
            <span className="text-sm font-sans font-normal text-primary-foreground/65"> / mo</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:border-l sm:border-white/15 sm:pl-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-primary-foreground/60">
              Total Interest
            </p>
            <p className="font-display text-xl text-gold font-semibold tabular-nums">
              {formatPrice(Math.round(result.totalInterest))}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-primary-foreground/60">
              Total Payable
            </p>
            <p className="font-display text-xl font-semibold tabular-nums">
              {formatPrice(Math.round(result.totalPayment))}
            </p>
          </div>
        </div>
      </div>
      <p className="text-[11px] text-muted-foreground">
        Indicative estimate only. Actual bank rates and eligibility may vary by plot category.
      </p>
    </div>
  );
}
