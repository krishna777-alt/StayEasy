import { ExternalLink, MapPin } from "lucide-react";

export default function Location({ location = {} }) {
  const address = location.address?.trim();
  const place = [location.description, address]
    .filter((value) => typeof value === "string" && value.trim())
    .join(", ");
  const hasLocation = Boolean(address && address !== "Location not available");
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    place || address || "",
  )}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    place || address || "",
  )}`;

  return (
    <div className="flex flex-col items-stretch gap-6 rounded-3xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-2xl backdrop-blur-md">
      <div className="flex items-start space-x-3.5">
        <div className="shrink-0 rounded-xl border border-amber-400/20 bg-amber-400/10 p-2.5 text-amber-400">
          <MapPin className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-serif text-base font-bold text-zinc-100">
            Location
          </h4>
          <p className="mt-0.5 text-xs font-semibold text-zinc-300">
            {address || "Location not available"}
          </p>
          {location.description && (
            <p className="mt-1 text-xs text-zinc-400">
              {location.description}
            </p>
          )}
        </div>
      </div>

      <div className="relative h-64 w-full shrink-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 md:h-80">
        {hasLocation ? (
          <iframe
            title={`Map showing ${place}`}
            src={mapUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-zinc-500">
            Map location unavailable
          </div>
        )}
      </div>

      {hasLocation && (
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-amber-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
        >
          Directions
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}