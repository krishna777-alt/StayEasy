import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import { api } from "../../../api/axios";
import SearchHeader from "./SearchHeader";
import LeftSideBar from "./LeftSideBar";

function toSearchHotel(hotel) {
  const amenities = Array.isArray(hotel.amenities)
    ? hotel.amenities
        .map((amenity) =>
          typeof amenity === "string" ? amenity : amenity?.title,
        )
        .filter((amenity) => typeof amenity === "string" && amenity.trim())
    : [];
  const images = Array.isArray(hotel.images) ? hotel.images : [];

  return {
    id: String(hotel._id),
    name: hotel.name,
    location: hotel.location || "",
    description: hotel.description || "",
    tagline: hotel.tagline || "",
    propertyType: hotel.propertyType || "Hotel",
    rating: Number(hotel.rating) || 0,
    reviewsCount: Number(hotel.reviewsCount) || 0,
    pricePerNight: Number(hotel.priceFrom) || 0,
    image:
      images.find((image) => typeof image === "string" && image.trim()) || "",
    amenities,
  };
}

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryLocation = searchParams.get("destination") || "";
  const queryCheckIn = searchParams.get("checkIn") || "";
  const queryCheckOut = searchParams.get("checkOut") || "";
  const queryGuests = searchParams.get("guests") || "2 Guests, 1 Room";
  const [hotels, setHotels] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedSort, setSelectedSort] = useState("recommended");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchError, setSearchError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHotels() {
      setIsLoading(true);
      setLoadError("");

      try {
        const { data } = await api.get("/hotels/display_hotels", {
          signal: controller.signal,
        });
        if (!Array.isArray(data?.hotels)) {
          throw new Error(data?.message || "The hotel response was invalid.");
        }

        setHotels(data.hotels.map(toSearchHotel));
      } catch (error) {
        if (!controller.signal.aborted) {
          setHotels([]);
          setLoadError(
            error.response?.data?.message ||
              error.message ||
              "Unable to load hotels.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadHotels();
    return () => controller.abort();
  }, [retryCount]);

  const amenities = useMemo(
    () => [...new Set(hotels.flatMap((hotel) => hotel.amenities))].sort(),
    [hotels],
  );

  const filteredHotels = useMemo(() => {
    const searchTerm = queryLocation.trim().toLowerCase();
    const matches = hotels.filter((hotel) => {
      const matchesDestination =
        !searchTerm ||
        [hotel.name, hotel.location, hotel.tagline, hotel.description]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(searchTerm));
      const matchesPrice = hotel.pricePerNight <= maxPrice;
      const matchesAmenities = selectedAmenities.every((amenity) =>
        hotel.amenities.includes(amenity),
      );

      return matchesDestination && matchesPrice && matchesAmenities;
    });

    if (selectedSort === "price-low") {
      return matches.sort((first, second) => first.pricePerNight - second.pricePerNight);
    }
    if (selectedSort === "price-high") {
      return matches.sort((first, second) => second.pricePerNight - first.pricePerNight);
    }
    if (selectedSort === "rating") {
      return matches.sort((first, second) => second.rating - first.rating);
    }
    return matches;
  }, [hotels, maxPrice, queryLocation, selectedAmenities, selectedSort]);

  const handleSearch = ({ location, checkIn, checkOut, guests }) => {
    setSearchError("");
    if (checkIn && checkOut && checkOut <= checkIn) {
      setSearchError("Check-out must be later than check-in.");
      return;
    }

    const params = new URLSearchParams();
    const destination = location.trim();
    if (destination) params.set("destination", destination);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests.trim()) params.set("guests", guests.trim());
    setSearchParams(params);
    setMobileFilterOpen(false);
  };

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((currentAmenities) =>
      currentAmenities.includes(amenity)
        ? currentAmenities.filter((selected) => selected !== amenity)
        : [...currentAmenities, amenity],
    );
  };

  const resetFilters = () => {
    setMaxPrice(20000);
    setSelectedAmenities([]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans pb-20">
      <SearchHeader
        key={searchParams.toString()}
        initialLocation={queryLocation}
        initialCheckIn={queryCheckIn}
        initialCheckOut={queryCheckOut}
        initialGuests={queryGuests}
        onSearch={handleSearch}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((isOpen) => !isOpen)}
            aria-expanded={mobileFilterOpen}
            className="lg:hidden mb-4 py-2 px-3 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-200"
          >
            {mobileFilterOpen ? "Hide filters" : "Show filters"}
          </button>
          <LeftSideBar
            isOpen={mobileFilterOpen}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            amenities={amenities}
            selectedAmenities={selectedAmenities}
            onAmenityToggle={toggleAmenity}
            onReset={resetFilters}
          />
        </div>

        <section className="lg:col-span-3 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/40 p-4 border border-zinc-800/60 rounded-xl">
            <div>
              <h1 className="text-xl font-bold text-zinc-100">
                {queryLocation ? "Stays in " : "Available stays"}
                {queryLocation && (
                  <span className="text-amber-400"> {queryLocation}</span>
                )}
              </h1>
              <p className="text-xs text-zinc-400">
                {isLoading
                  ? "Loading properties..."
                  : `Showing ${filteredHotels.length} properties`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-400">Sort by:</span>
                <select
                  value={selectedSort}
                  onChange={(event) => setSelectedSort(event.target.value)}
                  className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 rounded-xl px-3 py-2 focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="recommended">Featured & Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Guest Rating</option>
                </select>
              </div>
            </div>
          </div>

          {searchError && (
            <p role="alert" className="text-sm text-rose-300">
              {searchError}
            </p>
          )}

          {isLoading ? (
            <p role="status" className="rounded-2xl border border-zinc-800 p-12 text-center text-zinc-400">
              Loading hotels...
            </p>
          ) : loadError ? (
            <div
              role="alert"
              className="space-y-4 rounded-2xl border border-rose-500/30 p-12 text-center"
            >
              <p className="text-rose-300">{loadError}</p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300"
              >
                Try again
              </button>
            </div>
          ) : filteredHotels.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 p-12 text-center">
              <p className="font-semibold text-zinc-200">
                No stays match your search.
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                Try another destination or reset your filters.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredHotels.map((hotel) => (
                <article
                  key={hotel.id}
                  className="group bg-zinc-900/70 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all duration-300 shadow-xl grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="md:col-span-5 relative overflow-hidden h-64 md:h-auto bg-zinc-950">
                    {hotel.image ? (
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="h-full min-h-64 flex items-center justify-center text-xs text-zinc-500">
                        No image available
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md border border-amber-400/40 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {hotel.propertyType}
                    </span>
                  </div>

                  <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-zinc-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-400" />
                          {hotel.location || "Location not provided"}
                        </span>
                        <div className="flex items-center gap-1 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-md">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-amber-400 font-bold">
                            {hotel.rating ? hotel.rating.toFixed(1) : "New"}
                          </span>
                          <span className="text-zinc-500">
                            ({hotel.reviewsCount})
                          </span>
                        </div>
                      </div>

                      <h2 className="text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                        {hotel.name}
                      </h2>
                      {hotel.tagline && (
                        <p className="text-xs text-zinc-300">{hotel.tagline}</p>
                      )}
                      {hotel.description && (
                        <p className="line-clamp-2 text-xs leading-5 text-zinc-400">
                          {hotel.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {hotel.amenities.slice(0, 5).map((amenity) => (
                          <span
                            key={amenity}
                            className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-[11px] px-2.5 py-1 rounded-lg"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-800/80 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase text-zinc-400 tracking-wider">
                          Starting from
                        </p>
                        <p className="text-2xl font-extrabold text-amber-400">
                          ₹{hotel.pricePerNight.toLocaleString("en-IN")}{" "}
                          <span className="text-xs font-normal text-zinc-400">
                            / night
                          </span>
                        </p>
                      </div>

                      <Link
                        to={`/hotels/hotelDetails?hotelId=${encodeURIComponent(hotel.id)}`}
                        className="py-2.5 px-5 rounded-xl text-xs font-bold bg-amber-400 text-zinc-950 hover:bg-amber-300 transition-all shadow-md shadow-amber-400/20"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
