import { Metadata } from "next";
import { Heart, Trophy, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DonationWidget } from "@/components/donation-widget";
import { getBilingualAlternates } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  title: "Доска почета и Меценаты — ФОП Помощник",
  description:
    "Поддержите развитие бесплатной платформы для предпринимателей Украины ФОП Помощник. Список наших меценатов и партнеров.",
  openGraph: {
    title: "Доска почета — ФОП Помощник",
    description: "Благодарим меценатов, которые помогают платформе оставаться бесплатной",
    url: "/ru/sponsors",
    locale: "ru_UA",
  },
  alternates: getBilingualAlternates("/sponsors", "ru"),
};

export default function RuSponsorsPage() {
  const sponsors = [
    { name: "ФОП Иваненко", amount: 500, tier: "gold" },
    { name: "Studio WebVy", amount: 1000, tier: "platinum", link: "https://webvy.online" },
    { name: "ООО Технологии", amount: 300, tier: "silver" },
    { name: "Частный предприниматель", amount: 150, tier: "bronze" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-5xl">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-4 shadow-lg shadow-indigo-500/25">
            <Heart className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            Доска почета
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300">
            Благодарим меценатов, которые помогают сервису оставаться на 100% бесплатным ❤️
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
          <Card className="h-full dark:bg-gray-900 border-2 border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                <Star className="h-5 w-5 fill-current" />
                Платиновые партнеры
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Взнос от 1 000 грн (+ вечная ссылка на ваш сайт)</p>
              <ul className="space-y-2">
                {sponsors
                  .filter((s) => s.tier === "platinum")
                  .map((s, i) => (
                    <li key={i} className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400">
                      <Star className="h-4 w-4 fill-current" />
                      {s.link ? (
                        <a href={s.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {s.name}
                        </a>
                      ) : (
                        <span>{s.name}</span>
                      )}
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full dark:bg-gray-900 border-2 border-yellow-200 dark:border-yellow-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
                <Trophy className="h-5 w-5 fill-current" />
                Золотые меценаты
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Взнос от 500 грн (имя или название ФОП/компании)</p>
              <ul className="space-y-2">
                {sponsors
                  .filter((s) => s.tier === "gold")
                  .map((s, i) => (
                    <li key={i} className="flex items-center gap-2 font-semibold text-yellow-600 dark:text-yellow-400">
                      <Trophy className="h-4 w-4 fill-current" />
                      <span>{s.name}</span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <Star className="h-5 w-5 fill-current" />
                Серебряные меценаты
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Взнос от 200 грн</p>
              <ul className="space-y-2">
                {sponsors
                  .filter((s) => s.tier === "silver")
                  .map((s, i) => (
                    <li key={i} className="flex items-center gap-2 font-semibold text-gray-600 dark:text-gray-300">
                      <Star className="h-4 w-4 fill-current" />
                      <span>{s.name}</span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="h-full dark:bg-gray-900 border-2 border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <Heart className="h-5 w-5 fill-current" />
                Бронзовые меценаты
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Взнос от 100 грн</p>
              <ul className="space-y-2">
                {sponsors
                  .filter((s) => s.tier === "bronze")
                  .map((s, i) => (
                    <li key={i} className="flex items-center gap-2 font-semibold text-orange-600 dark:text-orange-400">
                      <Heart className="h-4 w-4 fill-current" />
                      <span>{s.name}</span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <DonationWidget />

        <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
          После доната от 500 грн напишите нам на support@fop-help.com или в Telegram @fophelp — добавим ваш бренд на Доску почета в течение 24 часов.
        </p>
      </main>
    </div>
  );
}
