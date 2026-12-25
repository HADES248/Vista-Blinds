import Link from "next/link";
import Image from "next/image"
import { LOGO } from "../lib/site";


// Exact map location (latitude, longitude) of the head office
const LAT_LNG = "28.684312,77.382437";
const MAP_SRC = `https://www.google.com/maps?ll=${LAT_LNG}&q=${LAT_LNG}&z=15&t=m&hl=en-US&output=embed`;


const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/vistafashionsofficial",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6V13h2.7v8z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/vistafashionsofficial/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.7.2-2.5l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.1-4.1-2.8 0-4.5 2.1-4.5 4.3 0 .9.3 1.9.8 2.4.1.1.1.2.1.4l-.3 1c0 .2-.2.3-.4.2-1.3-.6-2.1-2.3-2.1-3.8 0-3.1 2.3-6 6.7-6 3.5 0 6.2 2.5 6.2 5.9 0 3.5-2.2 6.4-5.2 6.4-1 0-2-.6-2.4-1.2l-.7 2.7c-.3 1-.9 2-1.4 2.8A10 10 0 1 0 12 2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/vistafashionsofficial/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@vistafurnishing",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/vista-furnishing/home/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM3.3 9h3.8v12H3.3zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.5z" />
      </svg>
    ),
  },
];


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
            <Image src={LOGO} alt="Vista Fashions" width={131} height={48} unoptimized className="mb-4 h-12 w-auto" />

            <p className="max-w-sm text-white/90">
              India's largest window blinds brand. Over 40 years of textile
              and window-covering expertise.
            </p>

            {/* Social Media Icons */}
            <div className="mt-4 flex items-center gap-4">
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vista Fashions on ${name}`}
                  title={name}
                  className="text-white/80 transition-colors duration-200 hover:text-accent"
                >
                  {icon}
                </a>
              ))}
            </div>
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
