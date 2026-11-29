import { Building2, User, X } from "lucide-react";

export default function BookingDetailsModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <span className="font-mono text-xs text-amber-400">
              {booking.id}
            </span>
            <h3 className="text-lg font-serif font-bold text-zinc-100">
              Booking Itinerary Summary
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-zinc-100"
            aria-label="Close booking details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl space-y-2">
            <h4 className="text-[10px] uppercase font-mono text-amber-400 tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> Customer Details
            </h4>
            <div className="grid grid-cols-2 gap-2 text-zinc-300">
              <p>
                <strong className="text-zinc-500">Name:</strong>{" "}
                {booking.customer.name}
              </p>
              <p>
                <strong className="text-zinc-500">Tier:</strong>{" "}
                {booking.customer.tier}
              </p>
              <p>
                <strong className="text-zinc-500">Email:</strong>{" "}
                {booking.customer.email}
              </p>
              <p>
                <strong className="text-zinc-500">Phone:</strong>{" "}
                {booking.customer.phone}
              </p>
              <p>
                <strong className="text-zinc-500">Guests:</strong>{" "}
                {booking.guests
                  ? `${booking.guests.adults} adults, ${booking.guests.children} children`
                  : "—"}
              </p>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl space-y-2">
            <h4 className="text-[10px] uppercase font-mono text-amber-400 tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> Property & Selected Room
            </h4>
            <div className="space-y-1 text-zinc-300">
              <p>
                <strong className="text-zinc-500">Hotel:</strong>{" "}
                {booking.hotel}
              </p>
              <p>
                <strong className="text-zinc-500">Selected Room:</strong>{" "}
                <span className="text-amber-400 font-semibold">
                  {booking.room}
                </span>
              </p>
              <p>
                <strong className="text-zinc-500">Check-In Date:</strong>{" "}
                {booking.dates.checkIn}
              </p>
              <p>
                <strong className="text-zinc-500">Check-Out Date:</strong>{" "}
                {booking.dates.checkOut}
              </p>
              <p>
                <strong className="text-zinc-500">Rooms / Nights:</strong>{" "}
                {booking.roomsBooked ?? "—"} / {booking.nights ?? "—"}
              </p>
              {booking.specialRequests && (
                <p>
                  <strong className="text-zinc-500">Special Requests:</strong>{" "}
                  {booking.specialRequests}
                </p>
              )}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase text-zinc-500 font-mono">
                Payment Status
              </span>
              <p className="font-bold text-zinc-200">
                {booking.paymentStatus}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase text-zinc-500 font-mono">
                Total Rate
              </span>
              <p className="text-xl font-serif font-bold text-amber-400">
                {booking.total}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="py-2 px-5 bg-zinc-800 text-zinc-200 rounded-xl text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
