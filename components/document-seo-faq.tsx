import Link from "next/link";
import { HelpCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { FAQStructuredData } from "@/components/structured-data";
import { DOCUMENT_SEO_DATA } from "@/lib/document-faq-data";

export function DocumentSeoFaq({ slug }: { slug: string }) {
  const data = DOCUMENT_SEO_DATA[slug];
  if (!data) return null;

  return (
    <section
      aria-labelledby={`faq-heading-${slug}`}
      className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 px-4"
    >
      <FAQStructuredData questions={data.faqs} />

      <div className="container mx-auto max-w-6xl space-y-8">
        <div className="bg-white dark:bg-gray-950/60 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2
            id={`faq-heading-${slug}`}
            className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3"
          >
            {data.heading}
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
            {data.summary}
          </p>

          <ul className="space-y-2.5">
            {data.keyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
              >
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {data.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-950/60 border border-gray-200 dark:border-gray-800 rounded-xl p-5"
            >
              <h3 className="flex items-start gap-2 text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pl-7">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-1">
            Корисні інструменти:
          </span>
          {data.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <span>{link.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
