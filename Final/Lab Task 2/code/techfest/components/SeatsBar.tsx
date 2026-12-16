export default function SeatsBar({booked, seats}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;
  const fillColor = isFull ? "bg-red-500" : "bg-blue-500";

  return (
    <div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full ${fillColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {booked} / {seats} seats booked
      </p>
    </div>
  );
}