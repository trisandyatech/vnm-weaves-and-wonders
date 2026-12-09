export const siteName = "VNM Sarees";

// Public site URL without trailing slash, e.g. https://www.vnmsarees.com
// Set VITE_SITE_URL at build time (see .github/workflows/deploy.yml) when using a custom domain.
export const siteUrl = (
  import.meta.env["VITE_SITE_URL"] ?? "https://www.vnmsarees.com"
).replace(/\/$/, "");

// Google Analytics 4 measurement ID (G-XXXXXXXXXX). Analytics is disabled when unset.
export const gaId: string | undefined = import.meta.env["VITE_GA_ID"] || undefined;

export const withBase = (path: string) => `${import.meta.env.BASE_URL}${path}`;
