"use client";

import dynamic from "next/dynamic";

const generators: Record<string, React.ComponentType> = {
  contract: dynamic(() => import("@/app/documents/contract/page"), { ssr: false }),
  act: dynamic(() => import("@/app/documents/act/page"), { ssr: false }),
  invoice: dynamic(() => import("@/app/documents/invoice/page"), { ssr: false }),
  nda: dynamic(() => import("@/app/documents/nda/page"), { ssr: false }),
  rent: dynamic(() => import("@/app/documents/rent/page"), { ssr: false }),
  "commercial-rent": dynamic(() => import("@/app/documents/commercial-rent/page"), { ssr: false }),
  sale: dynamic(() => import("@/app/documents/sale/page"), { ssr: false }),
  employment: dynamic(() => import("@/app/documents/employment/page"), { ssr: false }),
  loan: dynamic(() => import("@/app/documents/loan/page"), { ssr: false }),
  commission: dynamic(() => import("@/app/documents/commission/page"), { ssr: false }),
  construction: dynamic(() => import("@/app/documents/construction/page"), { ssr: false }),
  franchise: dynamic(() => import("@/app/documents/franchise/page"), { ssr: false }),
  transportation: dynamic(() => import("@/app/documents/transportation/page"), { ssr: false }),
  storage: dynamic(() => import("@/app/documents/storage/page"), { ssr: false }),
};

export function RuDocumentEmbed({ slug }: { slug: string }) {
  const Component = generators[slug];
  if (!Component) return null;
  return (
    <div className="[&_h1]:text-2xl [&_h1]:sm:text-3xl rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xs">
      <Component />
    </div>
  );
}
