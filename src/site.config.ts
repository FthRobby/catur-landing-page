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
  url: "https://therapist-astro.netlify.app",
  name: "Catur Syalifah Salsabillah",
  web3formskey: "03b29c60-5d12-4dc5-802a-271bfd6eade9",
  tagline:
    "Compassionate, evidence-based therapy for individuals, couples and families.",
  description:
    "A calm, confidential space to heal and grow. Individual, couples, family and sports psychology therapy, in person and online. Book a free 15-minute consult.",
  lang: "en",
  locale: "en_US",
  ogImage: "/og-image.jpg",
  therapist: {
    name: "Catur Syalifah Salsabillah, S.Sos.",
    credentials: "PsyD, Licensed Clinical Psychologist",
  },
  contact: {
    email: "hi.syalifahsalsab@gmail.com ",
    phone: "+6281289215640",
    linkedin: "https://www.linkedin.com/in/syalifahsalsab/",
    psychologyToday: "https://www.psychologytoday.com/",
    address: {
      street: "123 Willow Lane, Suite 4",
      city: "Portland",
      region: "OR",
      postalCode: "97205",
      country: "US",
    },
    hours: "",
  },

  /** Social profiles. Leave a value empty ('') to hide it. */
  social: {
    instagram: "",
    linkedin: "https://www.linkedin.com/in/syalifahsalsab/",
    psychologyToday: "https://www.psychologytoday.com/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Work Experience", href: "/works/" },
    { label: "Contact", href: "/contact-me/" },
  ],

  cta: { label: "Contact Me", href: "/contact-me/" },

  blog: {
    title: "Blog",
    description:
      "Gentle, practical articles on relationships, parenting, anxiety, grief and personal growth.",
    postsPerPage: 9,
    excerptWords: 40,
  },

  /**
   * schema.org type used for the practice in structured data (JSON-LD).
   * 'MedicalBusiness' suits most private practices; 'ProfessionalService'
   * is a good choice for coaching-focused practices.
   */
  schemaType: "MedicalBusiness",

  /** Shown in the footer. Keep or change to suit your region. */
  crisisNote:
    "If you are in crisis or thinking about harming yourself, call or text 988 (US) or your local emergency number right away.",
};

export type SiteConfig = typeof siteConfig;
