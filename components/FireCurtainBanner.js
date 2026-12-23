// Small cross-promotion banner linking to Vista's new Fire Curtain page.
const FIRE_URL = "https://vistafashions.com/tracks-and-rods/automatic-fire-curtain-system/";

export default function FireCurtainBanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24">
      <a
        href={FIRE_URL}
        target="_blank"
        rel="noopener"
        className="group relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl bg-stone-900 px-8 py-8 text-white transition hover:shadow-2xl md:flex-row md:items-center md:justify-between md:px-12"
      >
        {/* warm glow */}
        <div className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-orange-500/30 blur-3xl" />

        <div className="relative flex items-center gap-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400 to-orange-500 text-stone-900">
            {/* flame icon */}
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8" aria-hidden="true">
              <path d="M12.6 2.2c.3 2.6-.7 4.2-2 5.8-1.2 1.4-2.6 2.9-2.6 5.2 0 1.100.4 2.100 1.100 2.800-.1-1.700.7-2.700 1.700-3.700 1.100-1.200 2.300-2.500 2.100-5.400 2.700 1.800 4.600 4.400 4.600 7.400 0 3.600-2.800 6.700-6.700 6.700S4.100 19.900 4.100 16.300c0-3 1.600-5.100 3.400-7 1.700-1.800 3.400-3.500 3.600-6.200.2.100.9-.7 1.500-.9z" />
            </svg>
          </span>
          <div>
            <span className="mb-2 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold tracking-wider text-stone-900 uppercase">
              New launch
            </span>
            <h3 className="text-xl font-semibold md:text-2xl">Built for fire critical spaces</h3>
            <p className="text-sm text-stone-300">Fire Curtain Systems by Vista</p>
          </div>
        </div>

        <span className="relative rounded-full bg-white px-7 py-3 text-sm font-medium text-stone-900 transition group-hover:bg-amber-300">
          Explore fire curtains &rarr;
        </span>
      </a>
    </section>
  );
}
