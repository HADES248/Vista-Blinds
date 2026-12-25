import Link from "next/link";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import VideoPlayer from "../../components/VideoPlayer";
import FAQ from "../../components/FAQ";
import ProjectGallery from "../../components/ProjectGallery";
import FireCurtainBanner from "../../components/FireCurtainBanner";
import { collectionFaqs } from "../../lib/faqs";
import { BlindsIcon, LightControlIcon, PrivacyIcon, EnergyIcon } from "../../components/Icons";

// Blind types listed on the live Vista page.
// To show a photo, put a file in public/images and set image: "/images/roller.jpg"
const blinds = [
  { name: "Roller Blinds", text: "Clean, minimal and easy to operate.", image: "https://vistafashions.com/wp-content/uploads/2025/07/Screen-Mellow_ML-06-Black_V2-scaled.jpg" },
  { name: "Sheer Dimout (Zebra)", text: "Alternating bands for adjustable light.", image: "https://vistafashions.com/wp-content/uploads/2025/07/Sheer-Cosmos-SDCS-05.png" },
  { name: "Wooden Venetian", text: "Natural warmth for classic interiors.", image: "https://vistafashions.com/wp-content/uploads/2025/07/Wooden-Blind-Cover-Image.jpg" },
  { name: "Cellular Blinds", text: "Honeycomb structure for soft, filtered light.", image: "https://vistafashions.com/wp-content/uploads/2025/07/CLIFF-03-1-scaled-e1751631561251.jpg" },
  { name: "Aluminium Venetian", text: "Slim slats with crisp, modern lines.", image: "https://vistafashions.com/wp-content/uploads/2024/03/Aluminium-Blinds-midjourney-3.webp" },
  { name: "Roman Blinds", text: "Soft fabric folds with an elegant drape.", image: "https://vistafashions.com/wp-content/uploads/2024/05/Untitled-design-2024-05-03T164320.102.png" },
  { name: "S-Contour Blinds", text: "A flowing, curved profile.", image: "https://vistafashions.com/wp-content/uploads/2024/03/4.webp" },
  { name: "Vertical Blinds", text: "Ideal for wide windows and doors.", image: "https://vistafashions.com/wp-content/uploads/2024/09/1-5.jpg" },
];

// "Features of Vista Window Blinds" from the live page
const features = [
  { title: "Elegant Designs", text: "Styles that lift every interior.", Icon: BlindsIcon },
  { title: "Light Control", text: "Set the exact mood and brightness.", Icon: LightControlIcon },
  { title: "Privacy", text: "Comfort and calm inside your space.", Icon: PrivacyIcon },
  { title: "Energy Efficiency", text: "Help keep rooms cooler and more comfortable.", Icon: EnergyIcon },
];

const featured = "/product/roller-blinds-blackout-bamberg-bamberg-01";

// The factory video on YouTube. To change it, replace the ID (the part after "v=" in the video link).
const FACTORY_VIDEO_ID = "48SV5euB44E";

export const metadata = {
  title: "Window Blinds",
  description:
    "Explore Vista's range of window blinds - roller, sheer, wooden, aluminium and more. Made in India's largest blinds factory.",
  alternates: { canonical: "/window-blinds" },
};

export default function CollectionPage() {
  const marqueeItems = [...blinds, ...blinds]; // doubled so the loop is seamless

  return (
    <>
      {/* 1. PREMIUM HERO: full-bleed photo.
          Put your photo at public/images/hero.jpg. Until then the illustration in hero-fallback.svg shows. */}
      <section className="relative isolate flex min-h-[88vh] flex-col overflow-hidden text-white">
        <div className="kenburns absolute inset-0 -z-20">
          <Image
            src="/images/hero.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[75%_center] md:object-center"
          />
        </div>
        {/* dark overlays keep the text readable on any photo */}
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-night/90 via-night/55 to-night/10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/80 via-transparent to-night/30" />

        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-10 md:pt-20">
            <p className="fade-up mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-frost md:mb-5 md:text-xs md:tracking-[0.3em]">
              <span className="h-px w-10 bg-frost" />
              India&apos;s Largest &amp; #1 Window Blinds Brand
            </p>
            <h1 className="fade-up max-w-3xl text-4xl leading-[1.08] font-semibold sm:text-5xl md:text-7xl" style={{ animationDelay: "0.15s" }}>
              Where light meets <span className="text-frost">design.</span>
            </h1>
            <p className="fade-up mt-5 max-w-lg text-base text-white/85 md:mt-6 md:text-lg" style={{ animationDelay: "0.3s" }}>
              Premium window blinds for homes &amp; offices, from classic wooden venetians to smart motorised systems.
            </p>
            <div className="fade-up mt-7 flex flex-wrap gap-3 text-sm md:mt-9" style={{ animationDelay: "0.45s" }}>
              <a href="#range" className="rounded-full bg-white px-9 py-3.5 font-medium text-deep transition hover:-translate-y-0.5 hover:bg-frost">
                Explore the range
              </a>
              <Link href={`${featured}#quote`} className="rounded-full border border-white/60 bg-white/10 px-9 py-3.5 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-deep">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Glass stat bar (sits below the text, never on top of it) */}
        <div className="fade-up mx-auto w-full max-w-6xl px-5 pb-6 md:pb-8" style={{ animationDelay: "0.7s" }}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl border border-white/20 bg-white/10 px-5 py-5 backdrop-blur-md md:grid-cols-4 md:gap-6 md:px-6">
            {[
              ["40 Years", "of textile heritage"],
              ["3+ Factories", "across India"],
              ["1990s", "First to bring blinds to India"],
              ["#1 Brand", "India's largest blinds maker"],
            ].map(([big, small]) => (
              <div key={big}>
                <p className="text-lg font-semibold md:text-2xl">{big}</p>
                <p className="text-xs text-white/75 md:text-sm">{small}</p>
              </div>
            ))}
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

      {/* 3. THE RANGE */}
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
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-linear-to-br from-ice-200 to-frost text-xs uppercase tracking-widest">
                  {b.image ? (
                    <Image
                      src={b.image}
                      alt={b.name}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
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

      {/* 4. FIRE CURTAINS (new launch, links to Vista's page) */}
      <Reveal>
        <FireCurtainBanner />
      </Reveal>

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
                    <Icon />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-deep/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FACTORY VIDEO (YouTube) */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Inside Vista</p>
          <h2 className="mb-4 text-3xl font-semibold md:text-4xl">See how Vista is made</h2>
          <p className="mb-6 text-deep/70">
            Step inside the manufacturing unit where Vista&apos;s home furnishings are made, from fabric to finished product.
          </p>
          <dl className="mb-6 grid grid-cols-3 gap-4 text-sm">
            {[
              ["2.5 lakh", "sq ft facility"],
              ["80+", "wide-width looms"],
              ["64,000", "sq ft cut & sew"],
            ].map(([big, small]) => (
              <div key={small} className="rounded-2xl border border-ice-200 bg-white p-4">
                <dt className="text-xl font-semibold text-glacier">{big}</dt>
                <dd className="text-xs text-deep/60">{small}</dd>
              </div>
            ))}
          </dl>
          <a
            href="https://www.youtube.com/@vistafurnishing"
            target="_blank"
            rel="noopener"
            className="text-sm font-medium text-glacier hover:underline"
          >
            More on the Vista Furnishing YouTube channel &rarr;
          </a>
        </Reveal>
        <Reveal delay={150}>
          <div className="aspect-video overflow-hidden rounded-3xl bg-deep shadow-xl">
            <VideoPlayer youtubeId={FACTORY_VIDEO_ID} title="The making of premium home furnishings in Vista's manufacturing unit" />
          </div>
        </Reveal>
      </section>

      {/* 7. PROJECT IMAGE BANK (concept projects) */}
      <section className="bg-ice-100 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Inspiration</p>
            <h2 className="mb-3 text-3xl font-semibold md:text-5xl">Vista blinds in real spaces</h2>
            <p className="mb-10 max-w-xl text-deep/70">
              A look at how different blinds can work in homes, offices and hotels. Concept projects shown for inspiration.
            </p>
          </Reveal>
          <ProjectGallery />
        </div>
      </section>

      {/* 8. FAQ */}
      <FAQ items={collectionFaqs} />

      {/* 9. FINAL CTA: warm colour so it stands apart from the blue footer */}
      {/* 9. FINAL CTA: arctic aurora night sky, so it stands apart from the blue footer */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#04111d] via-[#0a2338] to-[#0d3350] px-6 py-20 text-center text-white">
            {/* aurora glows */}
            <div className="pointer-events-none absolute -top-6 -left-10 h-40 w-136 -rotate-6 rounded-full bg-[#2ee6a8]/45 blur-3xl" />
            <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-120 rotate-6 rounded-full bg-[#7b6bff]/45 blur-3xl" />
            <div className="pointer-events-none absolute top-10 left-1/3 h-32 w-104 rounded-full bg-[#4dd3ff]/35 blur-3xl" />
            {/* tiny snow dots */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1.5px)", backgroundSize: "48px 48px" }}
            />

            <div className="relative">
              <h2 className="mb-3 text-3xl font-semibold md:text-5xl">Turn your vision into reality</h2>
              <p className="mx-auto mb-9 max-w-xl text-white/80">Start with our blackout roller blind, then request a quote or find a dealer.</p>
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                <Link href={`${featured}#quote`} className="rounded-full bg-white px-8 py-3 font-medium text-deep transition hover:-translate-y-0.5 hover:bg-frost">
                  Get a Quote
                </Link>
                <Link href={`${featured}#dealer`} className="rounded-full border border-white/70 px-8 py-3 font-medium transition hover:-translate-y-0.5 hover:bg-white hover:text-deep">
                  Find a Dealer Near You
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
