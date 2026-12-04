/**
 * Therapist theme: site configuration
 * ---------------------------------------------------------------
 * This is the main file to edit when you set up the theme.
 * Practice details, navigation, SEO defaults, the consult form
 * and the Calendly embed all live here.
 *
 * Services are NOT listed here. Each service is a Markdown file in
 * `src/content/services/`. Add, remove or rename files there and the
 * Services page, the menu and the detail pages update automatically.
 */

export const siteConfig = {
  /** Your live site URL, without a trailing slash. Used for canonical URLs, Open Graph and the sitemap. */
  url: "https://syalifah.vercel.app",
  name: "Catur Syalifah Salsabillah",
  web3formskey: "03b29c60-5d12-4dc5-802a-271bfd6eade9",
  tagline:
    "Social Worker | Stakeholder Engagement | Social Mapping | PROPER | CSR & ESG Programs",
  description:
    "Certified Social Worker with hands-on experience in stakeholder engagement, social mapping, and PROPER, helping CSR and ESG programs create measurable value for the communities they serve.",
  lang: "en",
  locale: "en_US",
  ogImage: "/og-image.jpg",
  ogImageAlt: "Catur Syalifah Salsabillah, S.Sos.",
  therapist: {
    name: "Catur Syalifah Salsabillah, S.Sos.",
    credentials: "",
  },
  contact: {
    email: "hi.syalifahsalsab@gmail.com ",
    phone: "+6281289215640",
    linkedin: "https://www.linkedin.com/in/syalifahsalsab/",
    psychologyToday: "",
    address: {
      street: "",
      city: "",
      region: "",
      postalCode: "",
      country: "",
    },
    hours: "",
  },

  /** Social profiles. Leave a value empty ('') to hide it. */
  social: {
    linkedin: "https://www.linkedin.com/in/syalifahsalsab/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Work Experience", href: "/works/" },
    { label: "Contact Me", href: "/contact-me/" },
  ],
  cta: { label: "Contact Me", href: "/contact-me/" },
  schemaType: "ProfessionalService",
  crisisNote: "",
};

export type SiteConfig = typeof siteConfig;
