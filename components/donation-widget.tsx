"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Coffee, Sparkles, ShieldCheck, Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const JAR_URL = "https://send.monobank.ua/jar/9Ewef621zA";

export function DonationWidget() {
  const pathname = usePathname() || "/";
  const isRu = pathname === "/ru" || pathname.startsWith("/ru/");
  const prefix = isRu ? "/ru" : "";

  const [raised, setRaised] = useState<number | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(150);
  const goal = 25000;
  const progress = raised !== null ? Math.min((raised / goal) * 100, 100) : 0;

  useEffect(() => {
    let active = true;
    const fetchJarBalance = async () => {
      try {
        const response = await fetch("/api/jar-balance");
        if (response.ok && active) {
          const data = await response.json();
          if (typeof data.balance === "number") {
            setRaised(data.balance);
          }
        }
      } catch {
        // Не показуємо зламаний стан, якщо API Monobank тимчасово недоступний
      }
    };

    fetchJarBalance();
    const interval = setInterval(fetchJarBalance, 65 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const tiers = isRu
    ? [
        { amount: 50, emoji: "☕", label: "На кофе", desc: "Спасибо за пользу", popular: false },
        { amount: 150, emoji: "⚡", label: "Поддержка", desc: "День работы AI-серверов", popular: true },
        { amount: 500, emoji: "🏆", label: "Меценат", desc: "Имя на Доске почета", popular: false },
        { amount: 1000, emoji: "💎", label: "Партнер", desc: "Ссылка на ваш сайт", popular: false },
      ]
    : [
        { amount: 50, emoji: "☕", label: "На каву", desc: "Подяка за користь", popular: false },
        { amount: 150, emoji: "⚡", label: "Підтримка", desc: "День роботи AI-серверів", popular: true },
        { amount: 500, emoji: "🏆", label: "Меценат", desc: "Ім'я в Дошці пошани", popular: false },
        { amount: 1000, emoji: "💎", label: "Партнер", desc: "Посилання на ваш сайт", popular: false },
      ];

  const donateHref = selectedAmount ? `${JAR_URL}?a=${selectedAmount}` : JAR_URL;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-indigo-200/80 dark:border-indigo-900/70 bg-gradient-to-br from-white via-indigo-50/40 to-purple-50/60 dark:from-gray-900 dark:via-indigo-950/30 dark:to-purple-950/25 shadow-xl shadow-indigo-500/5 p-6 sm:p-8 md:p-10">
      {/* Декоративне світіння */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-400/15 dark:bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-400/15 dark:bg-blue-500/10 blur-3xl" />

      <div className="relative grid lg:grid-cols-12 gap-8 items-center">
        {/* Ліва колонка: цінність, вибір суми, прогрес і кнопка */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100/90 dark:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>
                {isRu
                  ? "100% бесплатный сервис — без подписок и paywall"
                  : "100% безкоштовний сервіс — без підписок і paywall"}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-snug">
              {isRu
                ? "Сервис сэкономил вам время или деньги на юристе?"
                : "Сервіс зекономив вам час або гроші на юристі?"}
            </h2>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {isRu
                ? "Один шаблон договора у юриста стоит 500–1 500 грн, а у нас все 24 инструмента и AI-помощник открыты бесплатно. Поддержите проект на комфортную сумму — это оплачивает AI-серверы и мгновенные обновления налогов 2027."
                : "Один шаблон договору в юриста коштує 500–1 500 грн, а в нас усі 24 інструменти та AI-помічник відкриті безкоштовно. Підтримайте проєкт на комфортну суму — це оплачує AI-сервери та миттєві оновлення податків 2027."}
            </p>
          </div>

          {/* Вибір суми в 1 клік */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {tiers.map((tier) => {
              const isSelected = selectedAmount === tier.amount;
              return (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => setSelectedAmount(tier.amount)}
                  className={`relative flex flex-col items-start text-left rounded-2xl p-3.5 border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-indigo-600 dark:border-indigo-400 bg-white dark:bg-gray-900 shadow-md shadow-indigo-500/15 scale-[1.02]"
                      : "border-gray-200/90 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50 hover:border-indigo-300 dark:hover:border-indigo-700"
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-2.5 right-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                      {isRu ? "Выбор" : "Топ"}
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">{tier.emoji}</span>
                    <span className="text-lg font-extrabold text-gray-900 dark:text-white">
                      {tier.amount} <span className="text-xs font-semibold text-gray-500">грн</span>
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {tier.label}
                  </span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight mt-0.5">
                    {tier.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Живий прогрес-бар (показується лише коли є реальна сума з Monobank) */}
          {raised !== null && (
            <div className="rounded-2xl bg-white/80 dark:bg-gray-950/50 border border-gray-200/80 dark:border-gray-800 p-4">
              <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {isRu ? "Сбор на AI-серверы и развитие 2027:" : "Збір на AI-сервери та розвиток 2027:"}
                </span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {progress.toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 h-full rounded-full transition-all duration-700"
                  style={{ width: `${Math.max(progress, 4)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                <span>
                  {isRu ? "Собрано:" : "Зібрано:"}{" "}
                  <strong className="text-gray-900 dark:text-gray-100">
                    {raised.toLocaleString(isRu ? "ru-RU" : "uk-UA")} грн
                  </strong>
                </span>
                <span>
                  {isRu ? "Цель:" : "Ціль:"}{" "}
                  <strong>{goal.toLocaleString(isRu ? "ru-RU" : "uk-UA")} грн</strong>
                </span>
              </div>
            </div>
          )}

          {/* Головна CTA-кнопка + довільна сума */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              asChild
              size="lg"
              className="flex-1 h-12 text-base font-bold rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all"
            >
              <a href={donateHref} target="_blank" rel="noopener noreferrer">
                <Heart className="mr-2 h-5 w-5 fill-white/20" />
                {selectedAmount
                  ? isRu
                    ? `Поддержать на ${selectedAmount} грн (Monobank)`
                    : `Підтримати на ${selectedAmount} грн (Monobank)`
                  : isRu
                  ? "Поддержать через Monobank"
                  : "Підтримати через Monobank"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <a
              href={JAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-12 px-5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap"
            >
              <Coffee className="mr-2 h-4 w-4 text-amber-500" />
              {isRu ? "Своя сумма" : "Своя сума"}
            </a>
          </div>
        </div>

        {/* Права колонка: QR-код + прозорість + Дошка пошани */}
        <div className="lg:col-span-4 flex flex-col items-center bg-white/90 dark:bg-gray-950/70 border border-gray-200/80 dark:border-gray-800 rounded-2xl p-5 text-center space-y-4">
          <div className="bg-white p-3 rounded-xl shadow-xs border border-gray-100">
            <img
              src="/mono-qr.png"
              alt={isRu ? "QR-код банки Monobank для поддержки проекта" : "QR-код банки Monobank для підтримки проєкту"}
              className="w-32 h-32 mx-auto"
            />
          </div>

          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            {isRu
              ? "Наведите камеру смартфона — перевод с любой карты Украины за 10 секунд (Apple Pay / Google Pay)"
              : "Наведіть камеру смартфона — переказ з будь-якої картки України за 10 секунд (Apple Pay / Google Pay)"}
          </p>

          <div className="w-full pt-3 border-t border-gray-200 dark:border-gray-800 text-left space-y-2 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
              <span>
                {isRu ? "100% на хостинг, AI-токены и новые шаблоны PDF" : "100% на хостинг, AI-токени та нові шаблони PDF"}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Award className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                {isRu ? "От 500 грн — ваш бренд в " : "Від 500 грн — ваш бренд у "}
                <Link
                  href={`${prefix}/sponsors`}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {isRu ? "Доске почета" : "Дошці пошани"}
                </Link>
              </span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
              <span>
                {isRu ? "Официальная банка Monobank" : "Офіційна банка Monobank"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
