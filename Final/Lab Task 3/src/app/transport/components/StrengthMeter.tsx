type StrengthMeterProps = { password: string };

const meterClasses = {
  empty: "h-full w-0 rounded-full bg-slate-200 transition-all duration-200",
  weak: "h-full w-1/3 rounded-full bg-rose-500 transition-all duration-200",
  fair: "h-full w-2/3 rounded-full bg-amber-400 transition-all duration-200",
  strong: "h-full w-full rounded-full bg-emerald-500 transition-all duration-200",
};
const labelClasses = {
  weak: "text-xs font-semibold text-rose-600",
  fair: "text-xs font-semibold text-amber-600",
  strong: "text-xs font-semibold text-emerald-600",
  empty: "text-xs font-semibold text-slate-500",
};

export default function StrengthMeter({ password }: StrengthMeterProps) {
  const score = [password.length >= 8, /[A-Z]/.test(password), /\d/.test(password)].filter(Boolean).length;
  const level = password.length === 0 ? "empty" : score === 3 ? "strong" : score === 2 ? "fair" : "weak";
  const label = level === "empty" ? "No password" : level === "strong" ? "Strong" : level === "fair" ? "Fair" : "Weak";

  return (
    <div className="space-y-1.5" aria-live="polite">
      <div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className={meterClasses[level]} /></div>
      <p className={labelClasses[level]}>Password strength: {label}</p>
    </div>
  );
}
