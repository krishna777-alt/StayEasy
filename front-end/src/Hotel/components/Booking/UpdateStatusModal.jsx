import { X } from "lucide-react";

export default function UpdateStatusModal({
  booking,
  status,
  onStatusChange,
  onSubmit,
  error,
  isSaving,
  onClose,
}) {
  if (!booking) return null;

  const allowedStatuses = {
    Pending: ["Confirmed", "Rejected", "Cancelled"],
    Confirmed: ["Checked In", "Cancelled"],
    "Checked In": ["Completed"],
    Completed: [],
    Cancelled: [],
    Rejected: [],
  }[booking.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <h3 className="text-lg font-serif font-bold text-zinc-100">
            Update Reservation Status
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100"
            aria-label="Close status update"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <p className="text-zinc-400">
            Modify operational state for booking{" "}
            <strong className="text-amber-400 font-mono">{booking.id}</strong>{" "}
            ({booking.customer.name}):
          </p>

          {allowedStatuses?.length ? (
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-mono text-amber-400">
                New Reservation Status
              </label>
              <select
                value={status}
                onChange={(event) => onStatusChange(event.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-zinc-100 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {allowedStatuses.map((allowedStatus) => (
                  <option key={allowedStatus} value={allowedStatus}>
                    {allowedStatus}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <p className="text-zinc-400">
              This booking has no further available status changes.
            </p>
          )}

          {status === "Cancelled" && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-rose-300 text-[11px]">
              Paid bookings must be refunded separately before they can be
              cancelled.
            </div>
          )}

          {error && (
            <p role="alert" className="text-rose-300">
              {error}
            </p>
          )}

          <div className="pt-4 border-t border-zinc-800 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 bg-zinc-800 text-zinc-300 rounded-xl text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isSaving ||
                !allowedStatuses?.includes(status)
              }
              className="py-2.5 px-5 bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300 rounded-xl text-xs transition-all shadow-lg shadow-amber-400/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Status Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
