function LeftSideBar({
  isOpen,
  maxPrice,
  setMaxPrice,
  amenities,
  selectedAmenities,
  onAmenityToggle,
  onReset,
}) {
  return (
    <aside
      className={`${isOpen ? "block" : "hidden"} lg:block lg:col-span-1 space-y-6 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 h-fit backdrop-blur-md`}
    >
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <h3 className="font-semibold text-lg text-zinc-100">Filter Stays</h3>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-amber-400 hover:underline"
        >
          Reset All
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90">
          Max Price / Night: <span className="text-zinc-100">₹{maxPrice}</span>
        </label>
        <input
          type="range"
          min="0"
          max="20000"
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-amber-400 bg-zinc-800 rounded-lg h-1.5 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-zinc-400">
          <span>₹0</span>
          <span>₹20,000+</span>
        </div>
      </div>

      {amenities.length > 0 && (
        <div className="space-y-2 border-t border-zinc-800/80 pt-4">
          <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90">
            Amenities
          </label>
          {amenities.map((amenity) => (
            <label
              key={amenity}
              className="flex items-center gap-3 text-sm text-zinc-300 hover:text-zinc-100 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => onAmenityToggle(amenity)}
                className="rounded border-zinc-700 bg-zinc-950 text-amber-400 focus:ring-amber-400"
              />
              {amenity}
            </label>
          ))}
        </div>
      )}
    </aside>
  );
}

export default LeftSideBar;
