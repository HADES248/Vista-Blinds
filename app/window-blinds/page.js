import Link from "next/link";
import Reveal from "../../components/Reveal";
import VideoPlayer from "../../components/VideoPlayer";
import { BlindsIcon, LightControlIcon, PrivacyIcon, EnergyIcon } from "../../components/Icons";


// Blind types listed on the live Vista page.
// To show a photo, put a file in public/images and set image: "/images/roller.jpg"
const blinds = [
  { name: "Roller Blinds", text: "Clean, minimal and easy to operate.", image: "" },
  { name: "Sheer Dimout (Zebra)", text: "Alternating bands for adjustable light.", image: "" },
  { name: "Wooden Venetian", text: "Natural warmth for classic interiors.", image: "" },
  { name: "Cellular Blinds", text: "Honeycomb structure for soft, filtered light.", image: "" },
  { name: "Aluminium Venetian", text: "Slim slats with crisp, modern lines.", image: "" },
  { name: "Roman Blinds", text: "Soft fabric folds with an elegant drape.", image: "" },
  { name: "S-Contour Blinds", text: "A flowing, curved profile.", image: "" },
  { name: "Vertical Blinds", text: "Ideal for wide windows and doors.", image: "" },
];

// "Features of Vista Window Blinds" from the live page
const features = [
  { title: "Elegant Designs", text: "Styles that lift every interior.", Icon: BlindsIcon },
  { title: "Light Control", text: "Set the exact mood and brightness.", Icon: LightControlIcon },
  { title: "Privacy", text: "Comfort and calm inside your space.", Icon: PrivacyIcon },
  { title: "Energy Efficiency", text: "Help keep rooms cooler and more comfortable.", Icon: EnergyIcon },
];

const featured = "/product/roller-blinds-blackout-bamberg-bamberg-01";

export default function CollectionPage() {
  const marqueeItems = [...blinds, ...blinds]; // doubled so the loop is seamless

  return (
    <>
      {/* 1. HERO with an animated blind */}
      <section className="relative overflow-hidden bg-linear-to-br from-ocean via-glacier to-sky text-white">
        {/* Put a short loop at public/videos/hero.mp4 to enable the video */}
        <video autoPlay muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-30">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Soft glowing circles */}
        <div className="float absolute -top-24 -left-24 h-96 w-96 rounded-full bg-frost/20 blur-3xl" />
        <div className="float absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky/30 blur-3xl" style={{ animationDelay: "2s" }} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:min-h-[85vh] md:grid-cols-2">
          <div>
            <p className="fade-up mb-4 text-xs uppercase tracking-[0.25em] text-ice-100">
              India&apos;s Largest &amp; #1 Window Blinds Brand
            </p>
            <h1 className="fade-up mb-6 text-4xl leading-tight font-semibold md:text-6xl" style={{ animationDelay: "0.15s" }}>
              Premium window blinds for homes &amp; offices.
            </h1>
            <p className="fade-up mb-8 max-w-md text-white/90" style={{ animationDelay: "0.3s" }}>
              Explore Vista&apos;s full range, from classic wooden venetians to smart motorised systems.
            </p>
            <div className="fade-up flex flex-wrap gap-3 text-sm" style={{ animationDelay: "0.45s" }}>
              <a href="#range" className="rounded-full bg-white px-8 py-3 font-medium text-deep transition hover:-translate-y-0.5 hover:bg-frost">
                Explore the range
              </a>
              <Link href={featured} className="rounded-full border border-white/70 px-8 py-3 transition hover:-translate-y-0.5 hover:bg-white hover:text-deep">
                Featured blind
              </Link>
            </div>
          </div>

          {/* Animated window: the blind slowly lowers and rises */}
          <div className="fade-up mx-auto w-full max-w-sm" style={{ animationDelay: "0.3s" }}>
            <div className="rounded-3xl border border-white/30 bg-white/10 p-4 shadow-2xl backdrop-blur">
              <div className="relative h-80 overflow-hidden rounded-2xl bg-linear-to-b from-frost via-ice-100 to-white md:h-96">
                {/* sun */}
                <div className="absolute top-8 right-8 h-14 w-14 rounded-full bg-yellow-100/90 blur-sm" />
                {/* the blind */}
                <div
                  className="blind-move absolute top-0 left-0 w-full border-b-4 border-ocean bg-ocean"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 2px, transparent 2px, transparent 14px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCROLLING BAND of blind names */}
      <section className="overflow-hidden border-y border-ice-200 bg-white py-5">
        <div className="marquee flex w-max gap-12 whitespace-nowrap text-sm tracking-widest text-glacier uppercase">
          {marqueeItems.map((b, i) => (
            <span key={i} className="flex items-center gap-12">
              {b.name} <span className="text-accent">&#9670;</span>
            </span>
          ))}
        </div>
      </section>

      {/* 3. TRUST STRIP (facts from the brief) */}
      <section className="bg-glacier py-12 text-center text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["40 Years", "of textile heritage"],
            ["3+ Factories", "across India"],
            ["1990s", "First to bring blinds to India"],
            ["#1 Brand", "India's largest blinds maker"],
          ].map(([big, small], i) => (
            <Reveal key={big} delay={i * 100}>
              <h3 className="text-2xl font-semibold text-white">{big}</h3>
              <p className="text-sm text-white/80">{small}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. THE RANGE */}
      <section id="range" className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">The Collection</p>
          <h2 className="mb-3 text-3xl font-semibold md:text-5xl">Explore our range of window blinds</h2>
          <p className="max-w-xl text-deep/70">Eight styles, each made to bring light, privacy and character to your space.</p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {blinds.map((b, i) => (
            <Reveal key={b.name} delay={(i % 4) * 100}>
              <article className="group h-full overflow-hidden rounded-3xl border border-ice-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex h-52 items-center justify-center overflow-hidden bg-linear-to-br from-ice-200 to-frost text-xs uppercase tracking-widest">
                  {b.image ? (
                    <img src={b.image} alt={b.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                  ) : (
                    "Add image"
                  )}
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-lg font-semibold">{b.name}</h3>
                  <p className="text-sm text-deep/70">{b.text}</p>
                  {b.name === "Roller Blinds" && (
                    <Link href={featured} className="mt-3 inline-block text-sm text-glacier transition group-hover:translate-x-1">
                      View blackout roller &rarr;
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. FEATURES */}
      <section className="bg-ice-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Why Vista</p>
            <h2 className="mb-12 text-3xl font-semibold md:text-5xl">Features of Vista window blinds</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, text, Icon }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="group h-full rounded-3xl bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-ice-100 text-glacier transition duration-300 group-hover:bg-glacier group-hover:text-white">
                    <Icon className="h-9 w-9" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-deep/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VIDEO */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 md:grid-cols-2 md:gap-14">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">See it in action</p>
          <h2 className="mb-4 text-3xl font-semibold md:text-4xl">Watch a Vista blind come to life</h2>
          <p className="text-deep/70">A short film showing how a blind looks, moves and controls light in a real room.</p>
        </Reveal>
        <Reveal delay={150}>
          <div className="aspect-video overflow-hidden rounded-3xl bg-deep shadow-xl">
            {/* Put your video at public/videos/showcase.mp4 */}
            <VideoPlayer
              src="/videos/showcase.mp4"
              poster="/images/video-showcase.svg"
              title="Vista blinds in action"
            />
          </div>
        </Reveal>
      </section>

      {/* 7. FINAL CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <div className="rounded-3xl bg-linear-to-br from-ocean via-glacier to-sky px-6 py-16 text-center text-white">
            <h2 className="mb-3 text-3xl font-semibold md:text-4xl">Turn your vision into reality</h2>
            <p className="mb-8 text-ice-100">Start with our blackout roller blind, then request a quote or find a dealer.</p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <Link href={`${featured}#quote`} className="rounded-full bg-white px-8 py-3 font-medium text-deep transition hover:-translate-y-0.5">
                Get a Quote
              </Link>
              <Link href={`${featured}#dealer`} className="rounded-full border border-white/70 px-8 py-3 transition hover:-translate-y-0.5 hover:bg-white hover:text-deep">
                Find a Dealer Near You
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}