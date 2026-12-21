"use client";

import { useEffect, useMemo, useState } from "react";
import FormField from "./components/FormField";
import PassCard from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { initialValues, validate, type FormFaults, type TransportValues } from "./validate";

const STORAGE_KEY = "aiub-transport-pass";
const inputClasses = {
  normal: "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
  error: "w-full rounded-xl border border-rose-400 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-100",
  valid: "w-full rounded-xl border border-emerald-400 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100",
};
const passwordInputClasses = {
  normal: "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
  error: "w-full rounded-xl border border-rose-400 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-100",
  valid: "w-full rounded-xl border border-emerald-400 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100",
};
const routeChoiceClasses = {
  selected: "flex cursor-pointer items-center gap-3 rounded-xl border border-blue-500 bg-blue-50 px-4 py-3 text-sm text-blue-800 transition",
  normal: "flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-slate-300",
};
const submitButtonClasses = {
  enabled: "rounded-xl bg-blue-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800",
  disabled: "cursor-not-allowed rounded-xl bg-slate-300 px-7 py-3 text-sm font-bold text-white transition",
};

export default function TransportPage() {
  const [values, setValues] = useState<TransportValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof TransportValues, boolean>>>({});
  const [formFaults, setFormFaults] = useState<FormFaults>({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Pick<TransportValues, "fullName" | "studentId" | "route" | "slot" | "months">;
        if (parsed && parsed.fullName && parsed.studentId && parsed.route && parsed.slot) {
          setValues({ ...initialValues, ...parsed, terms: true });
          setSubmitted(true);
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  const currentFaults = useMemo(() => validate(values), [values]);
  const errorCount = Object.keys(currentFaults).length;
  const hasInteracted = Object.values(touched).some(Boolean);
  const isValid = errorCount === 0;

  function updateField<K extends keyof TransportValues>(field: K, value: TransportValues[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setFormFaults(validate(next));
    if (field === "password" && touched.confirmPassword) setFormFaults(validate(next));
  }

  function leaveField(field: keyof TransportValues) {
    const nextTouched = { ...touched, [field]: true };
    setTouched(nextTouched);
    setFormFaults(validate(values));
  }

  function fieldClass(field: keyof TransportValues, password = false) {
    const classes = password ? passwordInputClasses : inputClasses;
    if (!touched[field]) return classes.normal;
    if (currentFaults[field]) return classes.error;
    return classes.valid;
  }

  function fieldError(field: keyof TransportValues) {
    return touched[field] ? formFaults[field] : undefined;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const allTouched: Partial<Record<keyof TransportValues, boolean>> = {};
    (Object.keys(initialValues) as (keyof TransportValues)[]).forEach((key) => { allTouched[key] = true; });
    setTouched(allTouched);
    const faults = validate(values);
    setFormFaults(faults);
    if (Object.keys(faults).length > 0) return;
    const savedApplication = {
      fullName: values.fullName,
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedApplication));
    setSubmitted(true);
  }

  function resetForm() {
    window.localStorage.removeItem(STORAGE_KEY);
    setValues(initialValues);
    setTouched({});
    setFormFaults({});
    setSubmitted(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  if (!ready) return <main className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Loading transport pass form...</main>;

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-slate-100 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-2xl text-white shadow-lg shadow-blue-700/20">🚌</div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">American International University-Bangladesh</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Monthly Transport Pass</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">Apply for your AIUB student bus pass. Complete the details below to reserve your monthly journey.</p>
        </div>

        {submitted ? <PassCard values={values} onApplyAgain={resetForm} /> : (
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-3xl rounded-3xl border border-white bg-white/95 p-5 shadow-xl shadow-slate-900/5 sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div><h2 className="text-lg font-bold text-slate-900">Student application</h2><p className="mt-1 text-xs text-slate-500">Fields marked with * are required.</p></div>
              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">Monthly pass</span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <FormField label="Full Name *" htmlFor="fullName" error={fieldError("fullName")} valid={!!touched.fullName && !currentFaults.fullName}>
                <input id="fullName" name="fullName" autoComplete="name" placeholder="e.g. Rahim Ahmed" value={values.fullName} onChange={(e) => updateField("fullName", e.target.value)} onBlur={() => leaveField("fullName")} className={fieldClass("fullName")} />
              </FormField>
              <FormField label="Student ID *" htmlFor="studentId" error={fieldError("studentId")} valid={!!touched.studentId && !currentFaults.studentId} hint="Format: 23-51234-1">
                <input id="studentId" name="studentId" placeholder="23-51234-1" value={values.studentId} onChange={(e) => updateField("studentId", e.target.value)} onBlur={() => leaveField("studentId")} className={fieldClass("studentId")} />
              </FormField>
              <FormField label="AIUB Email *" htmlFor="email" error={fieldError("email")} valid={!!touched.email && !currentFaults.email}>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="name@student.aiub.edu" value={values.email} onChange={(e) => updateField("email", e.target.value)} onBlur={() => leaveField("email")} className={fieldClass("email")} />
              </FormField>
              <FormField label="Mobile Number *" htmlFor="mobile" error={fieldError("mobile")} valid={!!touched.mobile && !currentFaults.mobile} hint="11 digits, starts with 013–019">
                <input id="mobile" name="mobile" type="tel" inputMode="numeric" maxLength={11} placeholder="01XXXXXXXXX" value={values.mobile} onChange={(e) => updateField("mobile", e.target.value.replace(/\D/g, ""))} onBlur={() => leaveField("mobile")} className={fieldClass("mobile")} />
              </FormField>
              <FormField label="Bus Route *" htmlFor="route" error={fieldError("route")} valid={!!touched.route && !currentFaults.route}>
                <select id="route" name="route" value={values.route} onChange={(e) => updateField("route", e.target.value)} onBlur={() => leaveField("route")} className={fieldClass("route")}>
                  <option value="">Choose your route</option><option>Uttara</option><option>Mirpur</option><option>Dhanmondi</option><option>Banasree</option><option>Mohammadpur</option>
                </select>
              </FormField>
              <FormField label="Number of Months *" htmlFor="months" error={fieldError("months")} valid={!!touched.months && !currentFaults.months} hint="Choose between 1 and 6 months">
                <input id="months" name="months" type="number" min="1" max="6" step="1" value={values.months} onChange={(e) => updateField("months", e.target.value)} onBlur={() => leaveField("months")} className={fieldClass("months")} />
              </FormField>

              <div className="md:col-span-2">
                <fieldset onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) leaveField("slot"); }}>
                  <legend className="mb-3 text-sm font-semibold text-slate-700">Pickup Slot *</legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {["7:00 AM", "8:30 AM", "10:00 AM"].map((slot) => (
                      <label key={slot} className={values.slot === slot ? routeChoiceClasses.selected : routeChoiceClasses.normal}>
                        <input type="radio" name="slot" value={slot} checked={values.slot === slot} onChange={(e) => updateField("slot", e.target.value)} className="h-4 w-4 accent-blue-700" />{slot}
                      </label>
                    ))}
                  </div>
                  {fieldError("slot") && <p className="mt-2 text-xs font-medium text-rose-600" role="alert">{fieldError("slot")}</p>}
                  {touched.slot && !currentFaults.slot && <p className="mt-2 text-xs font-medium text-emerald-600">Looks good</p>}
                </fieldset>
              </div>

              <FormField label="Password *" htmlFor="password" error={fieldError("password")} valid={!!touched.password && !currentFaults.password} hint="At least 8 characters, 1 uppercase letter and 1 digit">
                <div className="relative">
                  <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a password" value={values.password} onChange={(e) => updateField("password", e.target.value)} onBlur={() => leaveField("password")} className={fieldClass("password", true)} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-3 my-auto text-xs font-semibold text-blue-700">{showPassword ? "Hide" : "Show"}</button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>
              <FormField label="Confirm Password *" htmlFor="confirmPassword" error={fieldError("confirmPassword")} valid={!!touched.confirmPassword && !currentFaults.confirmPassword}>
                <div className="relative">
                  <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Re-enter your password" value={values.confirmPassword} onChange={(e) => updateField("confirmPassword", e.target.value)} onBlur={() => leaveField("confirmPassword")} className={fieldClass("confirmPassword", true)} />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-3 my-auto text-xs font-semibold text-blue-700">{showConfirmPassword ? "Hide" : "Show"}</button>
                </div>
              </FormField>

              <div className="md:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                  <input type="checkbox" checked={values.terms} onChange={(e) => updateField("terms", e.target.checked)} onBlur={() => leaveField("terms")} className="mt-0.5 h-4 w-4 rounded accent-blue-700" />
                  <span>I agree to follow the AIUB transport rules and understand that the monthly fee is 1,500 Tk. *</span>
                </label>
                {fieldError("terms") && <p className="mt-2 text-xs font-medium text-rose-600" role="alert">{fieldError("terms")}</p>}
              </div>
            </div>

            {errorCount > 0 && hasInteracted && <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800" aria-live="polite">{errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention</p>}
            <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">Total fee: <strong className="text-slate-800">{(Number(values.months) >= 1 && Number(values.months) <= 6 ? Number(values.months) * 1500 : 0).toLocaleString("en-BD")} Tk</strong></p>
              <button type="submit" disabled={!isValid} className={isValid ? submitButtonClasses.enabled : submitButtonClasses.disabled}>Apply for Pass</button>
            </div>
          </form>
        )}
        <p className="mt-6 text-center text-xs text-slate-400">AIUB Student Transport Services · Secure application form</p>
      </div>
    </main>
  );
}
