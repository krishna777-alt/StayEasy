import { useEffect, useMemo, useState } from "react";
import { api } from "../../api/axios";
import BookingDetailsModal from "../components/Booking/BookingDetailsModal";
import BookingHeader from "../components/Booking/BookingHeader";
import BookingTable from "../components/Booking/BookingTable";
import UpdateStatusModal from "../components/Booking/UpdateStatusModal";

const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  checked_in: "Checked In",
  completed: "Completed",
  cancelled: "Cancelled",
  rejected: "Rejected",
};

const NEXT_STATUSES = {
  Pending: ["Confirmed", "Rejected", "Cancelled"],
  Confirmed: ["Checked In", "Cancelled"],
  "Checked In": ["Completed"],
  Completed: [],
  Cancelled: [],
  Rejected: [],
};

const formatPaymentStatus = (status) =>
  status?.replaceAll("_", " ").replace(/\b\w/g, (letter) =>
    letter.toUpperCase(),
  ) || "—";

async function fetchBookings(hotelId, hotelName) {
  const { data } = await api.get(`/hotels/${hotelId}/bookings`);
  if (!Array.isArray(data.bookings)) {
    throw new Error("The server returned invalid booking data.");
  }

  return data.bookings.map((booking) => toBooking(booking, hotelName));
}

const toBooking = (booking, hotelName) => {
  const amount = Number(booking.totalAmount);
  const currency = booking.currency || "USD";
  const total = Number.isFinite(amount)
    ? /^[A-Z]{3}$/.test(currency)
      ? new Intl.NumberFormat(undefined, {
          style: "currency",
          currency,
        }).format(amount)
      : `${amount.toLocaleString()} ${currency}`
    : "—";

  return {
    bookingId: booking._id,
    id: booking.bookingCode || booking._id,
    customer: {
      name: booking.guestSnapshot?.fullName || booking.user?.name || "Guest",
      email: booking.guestSnapshot?.email || booking.user?.email || "—",
      phone: booking.guestSnapshot?.phone || "—",
      tier: "—",
    },
    hotel: hotelName,
    room: booking.room?.name || "Room unavailable",
    dates: {
      checkIn: booking.checkInDate?.slice(0, 10) || "—",
      checkOut: booking.checkOutDate?.slice(0, 10) || "—",
    },
    guests: booking.guests,
    roomsBooked: booking.roomsBooked,
    nights: booking.nights,
    specialRequests: booking.specialRequests,
    status: STATUS_LABELS[booking.status] || booking.status,
    paymentStatus: formatPaymentStatus(booking.paymentStatus),
    total,
  };
};

export default function BookingManagementTab() {
  const [bookings, setBookings] = useState([]);
  const [hotelId, setHotelId] = useState(null);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [updatingBookingId, setUpdatingBookingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [newStatusInput, setNewStatusInput] = useState("Confirmed");

  useEffect(() => {
    let isCurrent = true;

    async function loadBookings() {
      try {
        const { data } = await api.get("/hotels/dashboard");
        const currentHotelId = data.hotel?._id;
        const currentHotelName = data.hotel?.name;
        if (!currentHotelId || !currentHotelName) {
          throw new Error("No hotel is associated with this account.");
        }

        const hotelBookings = await fetchBookings(currentHotelId, currentHotelName);
        if (isCurrent) {
          setHotelId(currentHotelId);
          setBookings(hotelBookings);
          setLoadStatus("succeeded");
        }
      } catch (error) {
        if (isCurrent) {
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Could not load bookings. Please try again.",
          );
          setLoadStatus("failed");
        }
      }
    }

    loadBookings();
    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredBookings = useMemo(
    () =>
      bookings.filter((booking) => {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          booking.id.toLowerCase().includes(query) ||
          booking.customer.name.toLowerCase().includes(query) ||
          booking.hotel.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "All" || booking.status === statusFilter;

        return matchesSearch && matchesStatus;
      }),
    [bookings, searchQuery, statusFilter],
  );

  const updateBookingStatus = async (booking, status) => {
    setActionError("");
    setUpdatingBookingId(booking.bookingId);
    try {
      const { data } = await api.patch(
        `/hotels/${hotelId}/bookings/${booking.bookingId}/status`,
        { status: status.toLowerCase().replace(" ", "_") },
      );
      if (!data.booking?.status) {
        throw new Error("The server returned an invalid booking update.");
      }
      setBookings((currentBookings) =>
        currentBookings.map((currentBooking) =>
          currentBooking.bookingId === booking.bookingId
            ? {
                ...currentBooking,
                status:
                  STATUS_LABELS[data.booking.status] || data.booking.status,
                paymentStatus: formatPaymentStatus(data.booking.paymentStatus),
              }
            : currentBooking,
        ),
      );
      return true;
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          error.message ||
          "Could not update booking status. Please try again.",
      );
      return false;
    } finally {
      setUpdatingBookingId(null);
    }
  };

  const handleUpdateStatus = async (event) => {
    event.preventDefault();
    if (!selectedBooking) return;

    const updated = await updateBookingStatus(selectedBooking, newStatusInput);
    if (updated) {
      setActiveModal(null);
    }
  };

  const openDetailsModal = (booking) => {
    setActionError("");
    setSelectedBooking(booking);
    setActiveModal("details");
  };

  const openUpdateStatusModal = (booking) => {
    setActionError("");
    setSelectedBooking(booking);
    setNewStatusInput(
      NEXT_STATUSES[booking.status]?.[0] || booking.status,
    );
    setActiveModal("update");
  };

  const closeModal = () => setActiveModal(null);

  return (
    <div className="space-y-6 text-zinc-100 font-sans">
      <BookingHeader
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        onSearchChange={setSearchQuery}
        onStatusFilterChange={setStatusFilter}
      />

      {actionError && (
        <p role="alert" className="text-sm text-rose-300">
          {actionError}
        </p>
      )}

      {loadStatus === "loading" && (
        <p role="status" className="py-12 text-center text-zinc-400">
          Loading bookings...
        </p>
      )}

      {loadStatus === "failed" && (
        <p role="alert" className="py-12 text-center text-rose-300">
          {loadError}
        </p>
      )}

      {loadStatus === "succeeded" && (
        <BookingTable
          bookings={filteredBookings}
          updatingBookingId={updatingBookingId}
          onConfirm={(booking) => updateBookingStatus(booking, "Confirmed")}
          onReject={(booking) => updateBookingStatus(booking, "Rejected")}
          onViewDetails={openDetailsModal}
          onUpdateStatus={openUpdateStatusModal}
        />
      )}

      {activeModal === "details" && (
        <BookingDetailsModal
          booking={selectedBooking}
          onClose={closeModal}
        />
      )}

      {activeModal === "update" && (
        <UpdateStatusModal
          booking={selectedBooking}
          status={newStatusInput}
          onStatusChange={setNewStatusInput}
          onSubmit={handleUpdateStatus}
          error={actionError}
          isSaving={Boolean(updatingBookingId)}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
