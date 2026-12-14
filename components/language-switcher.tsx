"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSwitchTarget } from "@/lib/i18n-routes";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const isRu = pathname === "/ru" || pathname.startsWith("/ru/");

  const ukHref = getSwitchTarget(pathname, "uk");
  const ruHref = getSwitchTarget(pathname, "ru");

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-100/80 dark:bg-gray-900/80 p-0.5 text-[11px] sm:text-xs font-semibold shrink-0 ${className}`}
      role="group"
      aria-label="Перемикач мови / Переключатель языка"
    >
      <Link
        href={ukHref}
        hrefLang="uk-UA"
        className={`px-1.5 sm:px-2 py-1 rounded-md transition-colors leading-none ${
          !isRu
            ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
        aria-current={!isRu ? "page" : undefined}
      >
        UA
      </Link>
      <Link
        href={ruHref}
        hrefLang="ru-UA"
        className={`px-1.5 sm:px-2 py-1 rounded-md transition-colors leading-none ${
          isRu
            ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
        aria-current={isRu ? "page" : undefined}
      >
        RU
      </Link>
    </div>
  );
}
