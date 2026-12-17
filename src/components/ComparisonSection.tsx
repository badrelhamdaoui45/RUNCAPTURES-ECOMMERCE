import { COMPARISON_ROWS, COMPARISON_SPECS } from '../data/products';
import type { Product } from '../types';

interface ComparisonSectionProps {
  watches: Product[];
  onQuickAdd: (product: Product) => void;
}

export function ComparisonSection({ watches, onQuickAdd }: ComparisonSectionProps) {
  return (
    <section id="compare" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF4D00] uppercase">
            Specification Matrix
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B0C0E] sm:text-4xl">
            Find your wrist instrument.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#0B0C0E]/65">
          All three RUN CAPTURES watches share universal 22mm quick-release straps and
          instant Strava / TrainingPeaks synchronization.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/10">
              <th className="w-1/4 p-5 text-xs font-semibold tracking-wider text-[#0B0C0E]/50 uppercase">
                Specification
              </th>
              {watches.map((watch) => (
                <th key={watch.id} className="w-1/4 p-5 align-top">
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-bold text-[#0B0C0E]">{watch.name}</span>
                    <span className="font-mono-tabular text-sm font-semibold text-[#FF4D00]">
                      ${watch.price}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/6 text-sm">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.key} className="transition-colors hover:bg-[#F7F7F5]/60">
                <td className="p-4 pl-5 font-medium text-[#0B0C0E]/65">{row.label}</td>
                {watches.map((watch) => (
                  <td
                    key={watch.id}
                    className="font-mono-tabular p-4 pl-5 text-xs font-medium text-[#0B0C0E] sm:text-sm"
                  >
                    {COMPARISON_SPECS[watch.id]?.[row.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-5" />
              {watches.map((watch) => (
                <td key={watch.id} className="p-5">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(watch)}
                    className="w-full rounded-full border border-black/15 bg-[#0B0C0E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF4D00] cursor-pointer"
                  >
                    Add {watch.name}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
