// FAQ accordion. Uses the browser's built-in <details> tag, so it needs no JavaScript.
// It also adds "FAQPage" structured data, which helps Google show these questions in search.
//   items = [{ q: "Question?", a: "Answer." }, ...]
export default function FAQ({ items, eyebrow = "FAQs", title = "Frequently asked questions" }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <p className="mb-3 text-center text-xs uppercase tracking-[0.25em] text-glacier">{eyebrow}</p>
      <h2 className="mb-10 text-center text-3xl font-semibold md:text-4xl">{title}</h2>

      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-ice-200 bg-white px-6 py-1 transition open:border-glacier/40 open:shadow-md"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {item.q}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ice-100 text-xl leading-none text-glacier transition duration-300 group-open:rotate-45 group-open:bg-glacier group-open:text-white">
                +
              </span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-deep/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
