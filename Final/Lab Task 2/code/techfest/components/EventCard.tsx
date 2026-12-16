import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventType = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: EventType }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <div>
        <CategoryBadge category={event.category} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
      <div className="text-sm text-gray-600">
        <p>📅 {event.date}</p>
        <p>📍 {event.venue}</p>
      </div>
      <SeatsBar booked={event.booked} seats={event.seats} />
      <button
        disabled={isFull}
        className="mt-auto rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:bg-gray-300"
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </div>
  );
}