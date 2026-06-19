import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function EmiCalculator({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Plot Budget Calculator</DialogTitle>
        </DialogHeader>
        <PlotBudgetCalculator />
      </DialogContent>
    </Dialog>
  );
}

export default function PlotBudgetCalculator() {
  // Admin configurable
  const PRICE_PER_SQFT = 2500;

  const [budget, setBudget] = useState(3000000);

  const data = useMemo(() => {
    const sqft = budget > 0 ? budget / PRICE_PER_SQFT : 0;

    return {
      sqft,
      guntha: sqft / 1089,
      acre: sqft / 43560,
      sqm: sqft * 0.09290304,
      sqyard: sqft / 9,
      hectare: sqft / 107639.104,
      are: sqft / 1076.391,
      bigha: sqft / 27225, // Maharashtra approximation
    };
  }, [budget]);

  const formatNumber = (value: number, digits = 2) =>
    Number(value).toLocaleString("en-IN", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  return (
    <div className="bg-card rounded-2xl border p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-2">Plot Budget Calculator</h2>

      <p className="text-sm text-muted-foreground mb-6">
        Rate: {formatPrice(PRICE_PER_SQFT)} per Sq Ft
      </p>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Enter Your Budget</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value) || 0)}
          className="w-full rounded-md border px-4 py-3"
          placeholder="Enter budget"
        />
        <p className="mt-2 text-sm font-medium text-primary">
          Budget: {formatPrice(budget)}
        </p>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        For this budget, the land area you can buy is:
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Square Feet" value={formatNumber(data.sqft)} unit="Sq Ft" />
        <Stat label="Guntha" value={formatNumber(data.guntha)} unit="Guntha" />
        <Stat label="Acre" value={formatNumber(data.acre, 4)} unit="Acre" />
        <Stat label="Square Meter" value={formatNumber(data.sqm)} unit="Sq M" />
        <Stat label="Square Yard (Gaj)" value={formatNumber(data.sqyard)} unit="Sq Yd" />
        <Stat label="Hectare" value={formatNumber(data.hectare, 4)} unit="Hectare" />
        <Stat label="Are (R)" value={formatNumber(data.are)} unit="Are" />
        <Stat label="Bigha" value={formatNumber(data.bigha, 4)} unit="Bigha" />
      </div>
    </div>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-xl border p-4 text-center bg-muted/30">
      <div className="text-xs text-muted-foreground uppercase">{label}</div>
      <div className="text-lg font-semibold mt-2">
        {value} <span className="text-sm font-normal text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
