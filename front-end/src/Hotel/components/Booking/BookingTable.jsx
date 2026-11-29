import { Calendar, Eye, RotateCcw } from "lucide-react";

export default function BookingTable({
  bookings,
  updatingBookingId,
  onConfirm,
  onReject,
  onViewDetails,
  onUpdateStatus,
}) {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-950/80 text-amber-400 uppercase tracking-wider font-mono border-b border-zinc-800 text-[10px]">
            <tr>
              <th className="py-4 px-6">Booking ID / Guest</th>
              <th className="py-4 px-4">Hotel & Selected Room</th>
              <th className="py-4 px-4">Check-In / Out Dates</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-4">Payment</th>
              <th className="py-4 px-4 text-right">Total</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-12 text-center text-zinc-500">
                  No bookings found matching your search criteria.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div>
                      <span className="font-mono font-bold text-amber-400">
                        {booking.id}
                      </span>
                      <p className="font-medium text-zinc-100">
                        {booking.customer.name}
                      </p>
                      <span className="text-[10px] text-zinc-500">
                        {booking.customer.email}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-semibold text-zinc-200">
                      {booking.hotel}
                    </p>
                    <p className="text-[11px] text-amber-400/90 font-medium">
                      {booking.room}
                    </p>
                  </td>
                  <td className="py-4 px-4 font-mono text-zinc-300">
                    <div className="flex items-center gap-1 text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {booking.dates.checkIn} → {booking.dates.checkOut}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        booking.status === "Confirmed"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : booking.status === "Completed" ||
                              booking.status === "Checked In"
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                            : booking.status === "Pending"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse"
                              : booking.status === "Cancelled"
                                ? "bg-zinc-800 text-zinc-400 border-zinc-700"
                                : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        booking.paymentStatus === "Paid"
                          ? "text-emerald-400 bg-emerald-950/40"
                          : booking.paymentStatus === "Refunded"
                            ? "text-blue-400 bg-blue-950/40"
                            : "text-amber-400 bg-amber-950/40"
                      }`}
                    >
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right font-serif font-bold text-amber-400">
                    {booking.total}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      {booking.status === "Pending" && (
                        <>
                          <button
                            onClick={() => onConfirm(booking)}
                            disabled={Boolean(updatingBookingId)}
                            className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-lg text-[11px] font-semibold hover:bg-emerald-500/30"
                            title="Confirm Manual Booking"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => onReject(booking)}
                            disabled={Boolean(updatingBookingId)}
                            className="px-2.5 py-1 bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded-lg text-[11px] font-semibold hover:bg-rose-500/30"
                            title="Reject Pending Request"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => onViewDetails(booking)}
                        disabled={Boolean(updatingBookingId)}
                        className="p-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100"
                        title="View Customer & Room Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onUpdateStatus(booking)}
                        disabled={
                          Boolean(updatingBookingId) ||
                          ["Completed", "Cancelled", "Rejected"].includes(
                            booking.status,
                          )
                        }
                        className="p-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-400 hover:text-amber-400"
                        title="Update Reservation Status"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
