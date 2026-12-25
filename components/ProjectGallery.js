"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, projectCategories } from "../lib/projects";

// Tile heights, to give the grid a "masonry" look
const heights = { tall: "h-96", medium: "h-80", short: "h-64" };

// Placeholder colours per category (used when a tile has no photo yet)
const tints = {
  Home: "from-ocean to-sky",
  Office: "from-deep to-glacier",
  Hospitality: "from-night to-ocean",
};

export default function ProjectGallery() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* Filter buttons */}
      <div className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-5 py-2 text-sm transition ${filter === c
                ? "border-glacier bg-glacier text-white"
                : "border-ice-200 bg-white hover:border-glacier hover:text-glacier"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Tiles */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {shown.map((p) => (
          <article
            key={p.title}
            className={`group relative mb-5 break-inside-avoid overflow-hidden rounded-3xl ${heights[p.size]}`}
          >
            {p.image ? (
              <Image
                src={p.image}
                alt={`${p.blind} in ${p.title}`}
                fill
                unoptimized={p.image.startsWith("http")}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
            ) : (
              <div className={`relative h-full w-full bg-linear-to-br ${tints[p.category]} transition duration-700 group-hover:scale-110`}>
                {/* blind-slat pattern on top of the colour */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 2px, transparent 2px, transparent 18px)",
                  }}
                />
              </div>
            )}

            {/* Caption */}
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-night/85 via-night/20 to-transparent p-5 text-white">
              <span className="mb-2 w-fit rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur">{p.category}</span>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-white/80">{p.blind}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
