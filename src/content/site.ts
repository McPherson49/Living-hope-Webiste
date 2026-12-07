/**
 * Facts only the hospital can confirm.
 *
 * ┌─ SAMPLE DATA ────────────────────────────────────────────────────────────┐
 * │ `sampleData` is TRUE: the main phone and email are real, but the         │
 * │ emergency and WhatsApp numbers, street address, hours, doctors,          │
 * │ statistics and testimonials in src/content/ are demonstration values so  │
 * │ the design can be reviewed with realistic content. While the flag is on, │
 * │ every page stays `noindex`, robots.txt blocks crawlers, and the footer   │
 * │ says so. Replace the sample values with the hospital's real ones, then   │
 * │ set `sampleData: false` to go live.                                      │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * Anything still in [square brackets] is an unconfirmed placeholder. It renders
 * highlighted on the site, links fall back to the Contact page, and structured
 * data (JSON-LD) skips it until you replace it with the real value.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const site = {
  name: "Living Hope Hospital",
  tagline: "Compassionate, Quality Healthcare in Parakin, Ile-Ife",
  // Trailing " Book your appointment today." removed while booking is hidden.
  description:
    "Compassionate, quality healthcare in Parakin, Ile-Ife. Emergency, maternity, pediatric & general care.",
  url: siteUrl,

  /** Set to false once every sample value in src/content/ has been replaced with real details. */
  sampleData: true,

  contact: {
    // Real: phone and email. The emergency and WhatsApp numbers are still samples,
    // deliberately unroutable (all-zero subscriber part) so they reach no one.
    phone: "+234 902 737 6743",
    /** Set separately if the emergency line differs from the main number. */
    emergencyPhone: "0803 000 0001",
    gitwhatsapp: "0803 000 0002",
    email: "livingho@livinghopehospital.com",
    street: "Plot 12, Hope Avenue",
    area: "Parakin, Ile-Ife, Osun State, Nigeria",
    hours: "Mon–Sat, 8:00am – 6:00pm",
    emergencyHours: "24 hours a day, 7 days a week",
  },

  map: {
    /**
     * Searches Google Maps for the hospital by name so it resolves to its real listing in Parakin
     * (public directories place it in the Obalufe Layout, Eleyele). Once the hospital confirms its
     * exact pin, replace with Google Maps → Share → Embed a map / Copy link.
     */
    embedUrl:
      "https://www.google.com/maps?q=Living+Hope+Hospital,+Parakin,+Ile-Ife,+Osun+State,+Nigeria&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Living+Hope+Hospital%2C+Parakin%2C+Ile-Ife%2C+Osun+State%2C+Nigeria",
    /** e.g. { lat: 7.5, lng: 4.5 } — used in structured data once set. */
    geo: undefined as { lat: number; lng: number } | undefined,
  },

  /** Structured-data opening hours, e.g. ["Mo-Su 00:00-23:59"]. Optional. */
  openingHours: undefined as string[] | undefined,

  /** Full profile URLs. Leave undefined until the pages exist. */
  social: {
    facebook: undefined as string | undefined,
    instagram: undefined as string | undefined,
  },

  whatsappGreeting:
    "Hello Living Hope Hospital, I would like to make an enquiry.",
};

export type Site = typeof site;
