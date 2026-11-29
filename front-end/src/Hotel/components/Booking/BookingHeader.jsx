import { Filter, Search } from "lucide-react";

export default function BookingHeader({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusFilterChange,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
      <div>
        <h2 className="text-2xl font-serif font-bold tracking-tight">
          Hotel Booking Management
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Review guest itineraries, confirm manual bookings, handle
          cancellations, and update reservation states.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by booking ID, guest, hotel..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-amber-400" />
          <select
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value)}
            className="bg-transparent text-zinc-200 focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-zinc-900">
              All Statuses
            </option>
            <option value="Confirmed" className="bg-zinc-900">
              Confirmed
            </option>
            <option value="Pending" className="bg-zinc-900">
              Pending Review
            </option>
            <option value="Checked In" className="bg-zinc-900">
              Checked In
            </option>
            <option value="Completed" className="bg-zinc-900">
              Completed
            </option>
            <option value="Cancelled" className="bg-zinc-900">
              Cancelled
            </option>
            <option value="Rejected" className="bg-zinc-900">
              Rejected
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
