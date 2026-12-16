"use client";

import { useState } from "react";
import { events } from "../data";

const inputBase =
  "w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";
const inputOk = `${inputBase} border-gray-300`;
const inputErr = `${inputBase} border-red-500`;

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [eventId, setEventId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successEvent, setSuccessEvent] = useState("");

  const availableEvents = events.filter((e) => e.booked < e.seats);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Full name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      newErrors.email = "Enter a valid email";
    if (!studentId.trim()) newErrors.studentId = "Student ID is required";
    if (!eventId) newErrors.eventId = "Please select an event";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const chosen = events.find((ev) => ev.id === Number(eventId));
      setSuccessEvent(chosen ? chosen.title : "");
      setName("");
      setEmail("");
      setStudentId("");
      setEventId("");
    } else {
      setSuccessEvent("");
    }
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg md:p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Register for an Event
      </h1>

      {successEvent && (
        <div className="mb-6 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
          🎉 Registration successful! You are registered for{" "}
          <span className="font-bold">{successEvent}</span>.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? inputErr : inputOk}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? inputErr : inputOk}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Student ID
          </label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className={errors.studentId ? inputErr : inputOk}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Event
          </label>
          <select
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className={errors.eventId ? inputErr : inputOk}
          >
            <option value="">-- Select an event --</option>
            {availableEvents.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))}
          </select>
          {errors.eventId && (
            <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}