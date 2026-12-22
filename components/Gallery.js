"use client";

import { useState } from "react";

// Big image + clickable thumbnails. Needs "use client" because it uses state.
export default function Gallery({ photos, name }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="h-80 overflow-hidden rounded-3xl bg-linear-to-br from-ice-200 to-frost md:h-120">
        {photos[active] ? (
          <img src={photos[active]} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center p-5 text-center font-sans text-sm">
            Add product photo {active + 1} in public/images
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-3">
        {photos.map((p, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-20 flex-1 overflow-hidden rounded-xl bg-ice-200 border-2 ${
              i === active ? "border-glacier" : "border-transparent"
            }`}
          >
            {p && <img src={p} alt="" className="h-full w-full object-cover" />}
          </button>
        ))}
      </div>
    </div>
  );
}
