"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useAIAssistantStore } from "@/lib/ai-assistant-store";

export function Header() {
  const { openAssistant } = useAIAssistantStore();
  const pathname = usePathname() || "/";
  const isRu = pathname === "/ru" || pathname.startsWith("/ru/");
  const prefix = isRu ? "/ru" : "";

  return (
    <header className="border-b bg-white/85 dark:bg-gray-950/85 backdrop-blur-md sticky top-0 z-50 transition-colors">
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-3 grid grid-cols-[1fr_auto_1fr] lg:flex items-center lg:justify-between gap-2 min-h-[56px]">
        {/* Перемикач мови зліва на мобільному (у 1-й колонці сітки — фізично не може перекритися з логотипом) */}
        <div className="lg:hidden justify-self-start shrink-0">
          <LanguageSwitcher />
        </div>

        {/* Логотип: рівно по центру на мобільному, зліва на десктопі */}
        <div className="justify-self-center lg:justify-self-start min-w-0">
          <Link
            href={isRu ? "/ru" : "/"}
            className="flex items-center gap-1.5 sm:gap-2 hover:opacity-85 transition-opacity py-0.5 min-w-0"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-xs text-white shrink-0">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-300" />
            </div>
            <span className="text-[15px] sm:text-xl font-bold text-gray-900 dark:text-gray-100 whitespace-nowrap tracking-tight">
              {isRu ? "ФОП Помощник" : "ФОП Помічник"}
            </span>
          </Link>
        </div>

        {/* Навігація для десктопу */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 mx-auto">
          <Link
            href={`${prefix}/documents`}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
          >
            {isRu ? "Документы" : "Документи"}
          </Link>
          <Link
            href={`${prefix}/calculators`}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
          >
            {isRu ? "Калькуляторы" : "Калькулятори"}
          </Link>
          <Link
            href={`${prefix}/cities`}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
          >
            {isRu ? "Города" : "Міста"}
          </Link>
          <Link
            href={`${prefix}/blog`}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
          >
            Блог
          </Link>
          <Link
            href={`${prefix}/contact`}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
          >
            {isRu ? "Контакты" : "Контакти"}
          </Link>
          <Link
            href={`${prefix}/sponsors`}
            className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors whitespace-nowrap"
          >
            {isRu ? "💎 Меценаты" : "💎 Меценати"}
          </Link>
        </nav>

        {/* Праві елементи: LanguageSwitcher (десктоп) + Кнопка AI (десктоп) + ThemeToggle */}
        <div className="flex items-center justify-self-end gap-2.5 shrink-0">
          <div className="hidden lg:flex">
            <LanguageSwitcher />
          </div>

          <button
            onClick={() => openAssistant()}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.03] active:scale-95 transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0"
            aria-label={isRu ? "Открыть AI-Помощник" : "Відкрити AI-Помічник"}
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
            <span className="font-semibold tracking-tight">{isRu ? "AI-Помощник" : "AI-Помічник"}</span>
            <span className="hidden xl:inline-block text-[10px] bg-white/20 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
              2027
            </span>
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
