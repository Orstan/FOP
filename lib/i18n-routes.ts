export const BILINGUAL_CALCULATOR_SLUGS = [
  "fop-tax",
  "esv",
  "salary",
  "penalty",
  "vacation",
  "margin",
  "cash-flow",
  "roi",
  "break-even",
  "customs",
] as const;

export const BILINGUAL_DOCUMENT_SLUGS = [
  "contract",
  "act",
  "invoice",
  "nda",
  "rent",
  "commercial-rent",
  "sale",
  "employment",
  "loan",
  "commission",
  "construction",
  "franchise",
  "transportation",
  "storage",
] as const;

export const BILINGUAL_BLOG_SLUGS = [
  "fop-taxes-2027",
  "fop-tax-calendar-2027",
  "military-tax-fop-2027",
  "fop-reporting-2027",
  "choose-fop-group",
  "open-fop-diya",
] as const;

export const BILINGUAL_UK_PATHS = new Set<string>([
  "/",
  "/about",
  "/contact",
  "/sponsors",
  "/cities",
  "/calculators",
  ...BILINGUAL_CALCULATOR_SLUGS.map((s) => `/calculators/${s}`),
  "/documents",
  ...BILINGUAL_DOCUMENT_SLUGS.map((s) => `/documents/${s}`),
  "/blog",
  ...BILINGUAL_BLOG_SLUGS.map((s) => `/blog/${s}`),
]);

export function toRuPath(ukPath: string): string {
  if (ukPath === "/") return "/ru";
  return `/ru${ukPath}`;
}

export function toUkPath(ruPath: string): string {
  if (ruPath === "/ru" || ruPath === "/ru/") return "/";
  return ruPath.replace(/^\/ru/, "") || "/";
}

export function getSwitchTarget(pathname: string, targetLocale: "uk" | "ru"): string {
  const cleanPath = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const isRu = cleanPath === "/ru" || cleanPath.startsWith("/ru/");
  const ukEquivalent = isRu ? toUkPath(cleanPath) : cleanPath;

  if (targetLocale === "uk") {
    return ukEquivalent;
  }

  if (BILINGUAL_UK_PATHS.has(ukEquivalent) || ukEquivalent.startsWith("/cities/")) {
    return toRuPath(ukEquivalent);
  }
  return "/ru";
}

export function getBilingualAlternates(ukPath: string, locale: "uk" | "ru") {
  const ruPath = toRuPath(ukPath);
  return {
    canonical: locale === "uk" ? ukPath : ruPath,
    languages: {
      "uk-UA": ukPath,
      "ru-UA": ruPath,
      "x-default": ukPath,
    },
  };
}
