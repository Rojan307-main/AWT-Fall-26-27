"use client";

import type { TransportValues } from "../validate";

type PassCardProps = { values: TransportValues; onApplyAgain: () => void };

export default function PassCard({ values, onApplyAgain }: PassCardProps) {
  const fee = Number(values.months) * 1500;
  const details = [
    ["Student name", values.fullName],
    ["Student ID", values.studentId],
    ["Route", values.route],
    ["Pickup slot", values.slot],
    ["Duration", `${values.months} month${values.months === "1" ? "" : "s"}`],
  ];
  return (
    <section className="w-full max-w-xl rounded-3xl border border-emerald-100 bg-white p-7 shadow-xl shadow-emerald-950/5 sm:p-9" aria-live="polite">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-600">✓</div>
      <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Application successful</p>
      <h2 className="mt-2 text-center text-2xl font-bold text-slate-900">Your transport pass is ready</h2>
      <p className="mt-2 text-center text-sm text-slate-500">Keep this confirmation for your records.</p>
      <div className="mt-7 divide-y divide-slate-100 rounded-2xl border border-slate-100 px-5">
        {details.map(([label, value]) => <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm"><span className="text-slate-500">{label}</span><strong className="text-right text-slate-800">{value}</strong></div>)}
      </div>
      <div className="mt-5 rounded-2xl bg-blue-50 p-5 text-center">
        <p className="text-sm font-medium text-blue-700">Total fee payable</p>
        <p className="mt-1 text-3xl font-extrabold text-blue-950">{fee.toLocaleString("en-BD")} Tk</p>
        <p className="mt-1 text-xs text-blue-600">1,500 Tk × {values.months} month{values.months === "1" ? "" : "s"}</p>
      </div>
      <button type="button" onClick={onApplyAgain} className="mt-6 w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">Apply again</button>
    </section>
  );
}
