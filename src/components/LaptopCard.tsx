import type { Laptop } from "@/types/laptop";
import { formatPriceRange } from "@/lib/format";
import { getProcessorName } from "@/lib/processor";
import { Cpu, HardDrive, MemoryStick, Store } from "lucide-react";

interface LaptopCardProps {
  laptop: Laptop;
  score?: number;
  rank?: number;
}

export default function LaptopCard({
  laptop,
  score,
  rank,
}: LaptopCardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          {laptop.brand}
        </span>

        <div className="flex items-center gap-2">
          {rank !== undefined && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
              #{rank}
            </span>
          )}

          {score !== undefined && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              {score.toFixed(1)}% cocok
            </span>
          )}
        </div>
      </div>

      <h3 className="min-h-14 text-base font-bold leading-6 text-slate-900">
        {laptop.model}
      </h3>

      <p className="mt-3 text-lg font-extrabold text-blue-700">
        {formatPriceRange(laptop.minPrice, laptop.maxPrice)}
      </p>

      {laptop.minPrice === laptop.maxPrice && (
        <p className="mt-0.5 text-[11px] text-slate-400">
          Harga referensi dari {laptop.store}
        </p>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
        <span className="col-span-2 flex min-w-0 items-start gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
          <Cpu size={14} className="mt-0.5 shrink-0 text-blue-600" />
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Prosesor
            </span>
            <span className="block break-words font-semibold text-slate-700">
              {getProcessorName(laptop.model)}
            </span>
          </span>
        </span>

        <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
          <MemoryStick size={14} className="shrink-0 text-blue-600" />
          {laptop.vector[1]} GB RAM
        </span>

        <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
          <HardDrive size={14} className="shrink-0 text-blue-600" />
          {laptop.vector[2]} GB SSD
        </span>

        <span className="rounded-lg bg-slate-50 px-2.5 py-2">
          Skor GPU {laptop.vector[4]}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Store size={12} />
          {laptop.store}
        </span>
        <span>{laptop.condition}</span>
      </div>
    </article>
  );
}
