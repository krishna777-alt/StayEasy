import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    const destination = location.trim();
    if (destination) params.set("destination", destination);
    navigate(`/search?${params.toString()}`);
  }

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Background Image with Dark Luxury Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920&auto=format&fit=crop"
          alt="Luxury Resort Infinity Pool at Night"
          className="w-full h-full object-cover object-center scale-105 transform animate-pulse-slow"
        />
        {/* Multi-layered Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/40" />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 pb-24 flex flex-col items-center text-center">
        {/* Luxury Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          The Ultimate Sanctuary for Discerning Travelers
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white max-w-4xl leading-[1.15]">
          Redefining Modern{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
            Hospitality
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed font-light">
          Discover handpicked luxury suites, private villas, and 5-star retreats
          tailored to your desires with effortless booking.
        </p>

        {/* Floating Glassmorphic Search Bar */}
        <SearchBar
          handleSubmit={handleSubmit}
          location={location}
          setLocation={setLocation}
        />
      </div>

      {/* Decorative Bottom Subtle Glow Line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
    </section>
  );
}

function SearchBar({ handleSubmit, location, setLocation }) {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="
          grid grid-cols-1 md:grid-cols-[1fr_auto]
          items-end gap-4
          rounded-2xl border border-white/10
          bg-zinc-900/85 backdrop-blur-xl
          p-5 sm:p-6
          shadow-2xl shadow-black/40
        "
      >
        {/* Destination Input */}
        <div className="w-full space-y-2">
          <label
            htmlFor="destination"
            className="flex items-center gap-2 pl-1
              text-xs font-bold uppercase tracking-[0.15em]
              text-amber-400"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
              />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Destination
          </label>

          <div className="relative">
            <input
              id="destination"
              type="text"
              placeholder="Where would you like to stay?"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              autoComplete="off"
              required
              className="
                w-full h-14 rounded-xl
                border border-white/10
                bg-zinc-950/80
                px-4
                text-sm text-white
                placeholder:text-zinc-500
                outline-none
                transition-all duration-300
                hover:border-white/20
                focus:border-amber-400/70
                focus:ring-2 focus:ring-amber-400/20
              "
            />
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="
            group flex h-14 w-full md:w-auto
            items-center justify-center gap-3
            rounded-xl px-9
            bg-gradient-to-r from-amber-400 to-yellow-500
            text-sm font-bold text-zinc-950
            shadow-lg shadow-amber-500/20
            transition-all duration-300
            hover:-translate-y-0.5
            hover:shadow-xl hover:shadow-amber-500/30
            active:translate-y-0 active:scale-[0.98]
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-amber-300
            focus-visible:ring-offset-2
            focus-visible:ring-offset-zinc-900
          "
        >
          <svg
            className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path strokeWidth="2" strokeLinecap="round" d="m16 16 4 4" />
          </svg>
          Search Stays
        </button>
      </form>
    </div>
  );
}

export default Hero;
