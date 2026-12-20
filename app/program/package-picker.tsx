"use client";

import { useState } from "react";
import { PROGRAM_PAKET, rupiah } from "@/lib/site";

function IconCheck({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export default function PackagePicker() {
  const [selectedName, setSelectedName] = useState<string>("Growth");
  const selected =
    PROGRAM_PAKET.find((p) => p.name === selectedName) ?? PROGRAM_PAKET[1];

  return (
    <div>
      <p
        id="label-pilih-program"
        className="text-sm font-bold uppercase tracking-wide text-bark-700"
      >
        Pilih program
      </p>
      <div
        role="group"
        aria-labelledby="label-pilih-program"
        className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {PROGRAM_PAKET.map((paket) => {
          const active = selected.name === paket.name;
          return (
            <button
              key={paket.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedName(paket.name)}
              className={`flex flex-col items-center rounded-2xl border-2 px-4 py-5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600 active:scale-[0.98] ${
                active
                  ? "border-terracotta-500 bg-terracotta-500 text-white shadow-md"
                  : "border-bark-500/30 bg-white text-bark-900 hover:border-terracotta-500 hover:bg-terracotta-50"
              }`}
            >
              <span className="font-display text-xl font-bold">
                {paket.name}
              </span>
              <span
                className={`mt-1 text-xs font-bold uppercase tracking-wide ${
                  active ? "text-white" : "text-bark-700"
                }`}
              >
                {paket.sessions}x sesi
              </span>
              {paket.badge && (
                <span
                  className={`mt-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-sage-100 text-sage-700"
                  }`}
                >
                  {paket.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div
        aria-live="polite"
        className="mt-4 rounded-2xl border border-sage-500/25 bg-cream-100 p-5 md:p-6"
      >
        <p className="font-display text-lg font-bold text-bark-900">
          {selected.journey}
        </p>
        <p className="mt-1 text-sm text-bark-700">
          {selected.perWeek}x per minggu, {selected.sessions} sesi per
          periode.
        </p>
        <ul className="mt-4 space-y-2.5">
          {selected.manfaat.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                <IconCheck />
              </span>
              <span className="text-sm leading-relaxed text-bark-900">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-bark-700">
          {selected.ritme}
        </p>
        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-bark-500/15 pt-5 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-bark-700">
              Harga Spesial
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-terracotta-600">
              {rupiah(selected.hargaSpesial)}
              <span className="text-sm font-semibold text-bark-700">
                {" "}
                per bulan
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-bark-700">
              Harga Normal
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-bark-900">
              {rupiah(selected.hargaNormal)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-bark-700">
              Paling Hemat 3 Bulan
            </dt>
            <dd className="mt-1 font-display text-xl font-bold text-sage-700">
              {rupiah(selected.palingHemat3Bulan)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
