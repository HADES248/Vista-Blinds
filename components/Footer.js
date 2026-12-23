import Link from "next/link";
import { LOGO } from "../lib/site";

// Address as shown in the original Vista footer
const ADDRESS = "A-2, Loni Road Industrial Area, Site II opp, Mohan Nagar, Ghaziabad - 201007, Uttar Pradesh, India";
// Exact map location (latitude, longitude) of the head office
const LAT_LNG = "28.684312,77.382437";
const MAP_SRC = `https://www.google.com/maps?ll=${LAT_LNG}&q=${LAT_LNG}&z=15&t=m&hl=en-US&output=embed`;

export default function Footer() {
  return (
    <footer id="contact" className="bg-glacier text-sm text-white">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-6">
        {/* Address + map */}
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-ice-100">Head Office</p>
            <h3 className="mb-4 text-2xl font-semibold">Visit us</h3>
            <p className="mb-5 max-w-xs text-white/90">
              A-2, Loni Road Industrial Area, Site II opp, Mohan Nagar,
              Ghaziabad &ndash; 201007, Uttar Pradesh, India
            </p>
            <ul className="space-y-2">
              <li><a href="tel:+919560556655" className="hover:text-accent">+91 95605-56655</a></li>
              <li><a href="mailto:care@vistafashions.com" className="hover:text-accent">care@vistafashions.com</a></li>
            </ul>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${LAT_LNG}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-white px-6 py-2.5 font-medium text-glacier transition hover:bg-night hover:text-white"
            >
              Get directions
            </a>
          </div>

          <div className="h-72 overflow-hidden rounded-3xl border-4 border-white/30 shadow-xl md:h-80">
            <iframe
              title="Vista Fashions head office map"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        {/* Links */}
        <div className="mt-14 grid gap-10 border-t border-white/25 pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <img src={LOGO} alt="Vista Fashions" className="mb-4 h-12 w-auto" />
            <p className="max-w-sm text-white/90">
              India&apos;s largest window blinds brand. Over 40 years of textile
              and window-covering expertise.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-bold">Explore</h4>
            <ul className="space-y-2 text-white/90">
              <li><Link href="/window-blinds" className="hover:text-accent">Window Blinds</Link></li>
              <li>
                <Link href="/product/roller-blinds-blackout-bamberg-bamberg-01" className="hover:text-accent">
                  Roller Blinds
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-bold">Also from Vista</h4>
            <ul className="space-y-2 text-white/90">
              <li>Laminated Wooden Flooring</li>
              <li>Awnings &amp; Outdoor Umbrellas</li>
              <li>Curtain Tracks &amp; Rods</li>
              <li>
                <a
                  href="https://vistafashions.com/tracks-and-rods/automatic-fire-curtain-system/"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-accent"
                >
                  Fire Curtains <span className="ml-1 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-deep uppercase">New</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-ocean py-4 text-center text-xs text-white/90">
        &copy; {new Date().getFullYear()} Vista Furnishing Limited. Redesign concept by Smartways.
      </div>
    </footer>
  );
}
