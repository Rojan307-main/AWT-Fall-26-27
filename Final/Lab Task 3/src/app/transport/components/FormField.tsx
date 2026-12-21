import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  valid?: boolean;
  hint?: string;
  children: ReactNode;
};

export default function FormField({ label, htmlFor, error, valid, hint, children }: FormFieldProps) {
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-slate-700">{label}</label>
      {children}
      {error ? <p className="text-xs font-medium text-rose-600" role="alert">{error}</p> : valid ? <p className="text-xs font-medium text-emerald-600">Looks good</p> : hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}
