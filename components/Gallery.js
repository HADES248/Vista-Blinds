"use client";

import { useState } from "react";
import Image from "next/image";

// Big image + clickable thumbnails. Needs "use client" because it uses state.
export default function Gallery({ photos, name }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative h-80 overflow-hidden rounded-3xl bg-linear-to-br from-ice-200 to-frost md:h-120">
        {photos[active] ? (
          <Image
            key={photos[active]}
            src={photos[active]}
            alt={`${name} - photo ${active + 1}`}
            fill
            priority={active === 0}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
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
            aria-label={`Show photo ${i + 1} of ${photos.length}`}
            aria-pressed={i === active}
            className={`relative h-20 flex-1 overflow-hidden rounded-xl bg-ice-200 border-2 ${
              i === active ? "border-glacier" : "border-transparent"
            }`}
          >
            {p && <Image src={p} alt="" fill sizes="160px" className="object-cover" />}
          </button>
        ))}
      </div>
    </div>
  );
}