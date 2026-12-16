import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Total Events", value: events.length },
    { label: "Total Seats", value: totalSeats },
    { label: "Seats Booked", value: totalBooked },
  ];

  return (
    <div className="space-y-8">

      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-extrabold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-4 max-w-xl text-base text-sky-100 md:text-lg">
          Three days of coding, workshops and project showcases. Join us and
          build something amazing.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-6 text-center shadow">
            <p className="text-3xl font-bold text-blue-600">{s.value}</p>
            <p className="mt-1 text-sm text-gray-600">{s.label}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Featured Events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}