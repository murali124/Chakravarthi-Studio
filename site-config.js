// Single source of truth for reusable business and domain values.
// Update values here once; consume from this file across app/SEO/auth.
export const SITE_CONFIG = {
  siteUrl: "https://yourstudio.in/",
  domain: "yourstudio.in",
  brandName: "Chakravarthi Studio",
  city: "Tamil Nadu",
  address: "",
  googleMapsUrl: "",
  openingHoursDisplay: "",
  phoneE164: "+919999999999",
  phoneDisplay: "+91 99999 99999",
  whatsappNumber: "919999999999",
  defaultLanguage: "ta",
  supportedLanguages: ["ta", "en"],
  imagePolicy: {
    format: "webp",
    heroLoading: "eager",
    belowFoldLoading: "lazy",
    requireExplicitDimensions: true
  },
  contentPolicy: {
    preserveTamilBulletsExact: true,
    serviceSectionOrder: ["01", "02", "03", "04"],
    allowTamilParaphrasing: false
  }
};
