import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "../../../components/Gallery";
import Reveal from "../../../components/Reveal";
import VideoPlayer from "../../../components/VideoPlayer";
import QuoteForm from "../../../components/QuoteForm";
import DealerFinder from "../../../components/DealerFinder";
import FAQ from "../../../components/FAQ";
import { bambergFaqs } from "../../../lib/faqs";
import { products } from "../../../lib/products";
import { SITE_URL } from "../../../lib/site";

// Tells Next.js which slugs exist so each product page is built ahead of time.
export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) return {};
  return {
    title: product.name,
    description: product.intro,
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      title: product.name,
      description: product.intro,
      url: `/product/${slug}`,
      images: [{ url: product.photos[0], alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params; // the part of the URL after /product/
  const product = products[slug];
  if (!product) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.intro,
      image: product.photos.map((p) => `${SITE_URL}${p}`),
      category: product.category,
      brand: { "@type": "Brand", name: "Vista Fashions" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Window Blinds", item: `${SITE_URL}/window-blinds` },
        { "@type": "ListItem", position: 2, name: product.name, item: `${SITE_URL}/product/${slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Breadcrumb */}
      <div className="mx-auto max-w-6xl px-5 py-5 text-sm text-deep/60">
        <Link href="/window-blinds" className="hover:text-glacier">Window Blinds</Link>
        {" / "}{product.category}{" / "}{product.name}
      </div>

      {/* 1. Gallery + info */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.1fr_1fr] md:gap-14">
        <div className="fade-up">
          <Gallery photos={product.photos} name={product.name} />
        </div>

        <div className="fade-up" style={{ animationDelay: "0.2s" }}>
          {product.tags.map((t) => (
            <span key={t} className="mr-2 inline-block rounded-full bg-ice-100 px-4 py-1 text-xs text-glacier">
              {t}
            </span>
          ))}
          <h1 className="mt-3 mb-4 text-3xl font-semibold md:text-4xl">{product.name}</h1>
          <p className="text-deep/70">{product.intro}</p>

          <ul className="my-6 text-sm">
            {product.features.map((f) => (
              <li key={f} className="border-b border-ice-200 py-3">
                <span className="mr-2 font-bold text-glacier">&#10003;</span>{f}
              </li>
            ))}
          </ul>

          {/* The two main buttons: scroll to the dedicated sections below */}
          <div className="flex flex-wrap gap-3 text-sm">
            <a href="#quote" className="rounded-full bg-glacier px-8 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-ocean">
              Get a Quote
            </a>
            <a href="#dealer" className="rounded-full border border-glacier px-8 py-3 font-medium text-glacier transition hover:-translate-y-0.5 hover:bg-glacier hover:text-white">
              Find a Dealer Near You
            </a>
          </div>
        </div>
      </section>

      {/* 2. Highlights */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {product.highlights.map((h, i) => (
            <Reveal key={h} delay={i * 100}>
              <div className="rounded-2xl border border-ice-200 bg-white p-6 text-center font-medium transition hover:-translate-y-1 hover:shadow-lg">
                {h}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Specs + operating options */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:gap-14">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Specifications</p>
          <h2 className="mb-6 text-3xl font-semibold">Fabric details</h2>
          <dl className="overflow-hidden rounded-2xl border border-ice-200 bg-white text-sm">
            {product.specs.map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-ice-200 px-5 py-4 last:border-0">
                <dt className="text-deep/60">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150}>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Operation</p>
          <h2 className="mb-6 text-3xl font-semibold">Operating options</h2>
          <ul className="space-y-3 text-sm">
            {product.operations.map((o, i) => (
              <li key={o} className="flex items-center gap-4 rounded-2xl border border-ice-200 bg-white px-5 py-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-glacier text-xs text-white">0{i + 1}</span>
                {o}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 4. Video */}
      <section className="bg-ice-100 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14">
          <Reveal>
            <div className="aspect-video overflow-hidden rounded-3xl bg-deep shadow-xl">
              {/* Put your video at public/videos/product.mp4 (thumbnail: public/images/video-product.svg) */}
              <VideoPlayer
                src="/videos/product.mp4"
                poster="/images/video-product.svg"
                title="Technical cutaway showing the internals of the blind"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-glacier">Technical Cutaway</p>
            <h2 className="mb-4 text-3xl font-semibold">See what&apos;s inside</h2>
            <p className="text-deep/70">A technical cutaway that shows the internals of the blind and how it is built.</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ (helps users and SEO) */}
      <FAQ items={bambergFaqs} eyebrow="Product FAQs" title="Questions about this blind" />

      {/* 5. DEDICATED GET A QUOTE */}
      <section id="quote" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24">
        <Reveal>
          <p className="mb-3 text-center text-xs uppercase tracking-[0.25em] text-glacier">Get a Quote</p>
          <h2 className="mb-3 text-center text-3xl font-semibold md:text-4xl">Request a quote for {product.name}</h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-deep/70">
            Share a few details about your window and we&apos;ll get back to you.
          </p>
          <QuoteForm productName={product.name} operations={product.operations} />
        </Reveal>
      </section>

      {/* 6. DEDICATED FIND A DEALER */}
      <section id="dealer" className="scroll-mt-24 bg-linear-to-br from-ocean via-glacier to-sky py-24 text-white">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-ice-100">Find a Dealer</p>
            <h2 className="mb-4 text-3xl font-semibold md:text-4xl">Find a Vista dealer near you</h2>
            <p className="mb-6 text-white/90">
              See the blind in person and get expert help. Tell us where you are and we&apos;ll connect you.
            </p>
            <p className="text-sm text-white/90">
              Prefer to talk? Call{" "}
              <a href="tel:+919560556655" className="font-medium text-white underline">+91 95605-56655</a>{" "}
              or email{" "}
              <a href="mailto:care@vistafashions.com" className="font-medium text-white underline">care@vistafashions.com</a>
            </p>
          </Reveal>
          <Reveal delay={150}>
            <DealerFinder />
          </Reveal>
        </div>
      </section>

      {/* 7. Free consultation */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <div className="rounded-3xl bg-white px-6 py-14 text-center shadow-sm">
            <h2 className="mb-3 text-3xl font-semibold">Get a free in-home design consultation</h2>
            <p className="mb-6 text-deep/70">Our team can help you choose the right blind for every window.</p>
            <a href="#quote" className="inline-block rounded-full bg-glacier px-8 py-3 text-sm font-medium text-white transition hover:bg-ocean">
              Book your free consultation
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
