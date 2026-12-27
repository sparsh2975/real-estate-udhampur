"use client";

import type { Property } from "@/lib/db";

type Props = {
  listings: Property[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const STATUS_STYLES: Record<Property["status"], string> = {
  Available: "border-gold bg-gold/15 text-gold hover:bg-gold hover:text-forest-deep",
  Reserved: "border-sage/50 bg-sage/10 text-sage hover:bg-sage/30",
  Sold: "border-warm-white/15 bg-transparent text-warm-white/30 cursor-not-allowed",
};

export default function PlotGrid({ listings, selectedId, onSelect }: Props) {
  if (listings.length === 0) return null;

  return (
    <div>
      <p className="mb-4 text-center text-[13px] text-sage">
        Tap a plot to see it below
      </p>
      <div className="mx-auto grid max-w-2xl grid-cols-6 gap-2.5 sm:grid-cols-8 md:grid-cols-10">
        {listings.map((p, i) => (
          <button
            key={p.id}
            type="button"
            disabled={p.status === "Sold"}
            onClick={() => onSelect(p.id)}
            title={`${p.title} — ${p.sizeLabel} — ${p.status}`}
            aria-label={`${p.title}, ${p.sizeLabel}, ${p.status}`}
            className={`relative flex aspect-square items-center justify-center border text-[12px] font-medium transition-all duration-200 ease-premium ${
              STATUS_STYLES[p.status]
            } ${
              selectedId === p.id
                ? "ring-2 ring-gold ring-offset-2 ring-offset-forest"
                : ""
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-sage">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-gold bg-gold/15" />
          Available
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-sage/50 bg-sage/10" />
          Reserved
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-warm-white/15" />
          Sold
        </span>
      </div>
    </div>
  );
}
