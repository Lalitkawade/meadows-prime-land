import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Land Price Calculator</DialogTitle>
        </DialogHeader>
        <PricePerUnitCalculator />
      </DialogContent>
    </Dialog>
  );
}

export default function PricePerUnitCalculator() {
  const [price, setPrice] = useState<number>(2000000);
  const [unitKey, setUnitKey] = useState<string>("acre");

  const selectedUnit = UNITS.find((u) => u.key === unitKey) ?? UNITS[0];

  const pricePerSqFt = useMemo(() => {
    if (!price || price <= 0) return 0;
    return price / selectedUnit.sqft;
  }, [price, selectedUnit]);

  const values = useMemo(() => {
    return UNITS.map((u) => ({
      ...u,
      price: pricePerSqFt * u.sqft,
    }));
  }, [pricePerSqFt]);

  return (
    <div className="bg-card rounded-2xl border p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-2">Land Price Calculator</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Enter a price for one unit and see the equivalent price for all other units.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <Label className="mb-2 block">Enter Price</Label>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            placeholder="e.g. 2000000"
          />
          <p className="mt-2 text-sm font-medium text-primary">
            {formatPrice(price)} per {selectedUnit.label}
          </p>
        </div>

        <div>
          <Label className="mb-2 block">Select Unit</Label>
          <Select value={unitKey} onValueChange={setUnitKey}>
            <SelectTrigger>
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

      <p className="text-sm text-muted-foreground mb-4">
        Equivalent price for each unit:
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {values.map((u) => (
          <Stat
            key={u.key}
            label={u.label}
            value={formatPrice(u.price)}
            highlight={u.key === unitKey}
          />
        ))}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 text-center ${
        highlight ? "bg-primary/10 border-primary/30" : "bg-muted/30"
      }`}
    >
      <div className="text-xs text-muted-foreground uppercase">{label}</div>
      <div className="text-lg font-semibold mt-2">{value}</div>
    </div>
  );
}

