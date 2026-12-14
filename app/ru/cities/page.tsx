import { Metadata } from 'next';
import Link from 'next/link';
import { ruCitiesData } from '@/lib/ru-cities-data';
import { getBilingualAlternates } from '@/lib/i18n-routes';
import { MapPin, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ФОП в Городах Украины — Калькуляторы и Документы для Предпринимателей 2027',
  description:
    'Бесплатные инструменты для предпринимателей во всех городах Украины. Калькуляторы налогов ФОП 2027, конструктор договоров, акты и счета. Выберите свой город для локальной информации о ведении ФОП.',
  keywords: [
    'ФОП Украина города',
    'предпринимательство в Украине',
    'открыть ФОП в Украине',
    'налоги ФОП 2027 города',
    'калькулятор налогов ФОП',
    'документы для бизнеса',
    'ЕСВ расчет 2027',
    'города Украины ФОП',
  ],
  alternates: getBilingualAlternates('/cities', 'ru'),
  openGraph: {
    title: 'ФОП в Городах Украины — Инструменты для Предпринимателей 2027',
    description:
      'Бесплатные калькуляторы налогов 2027 и конструктор документов для ФОП во всех городах Украины',
    type: 'website',
    locale: 'ru_UA',
    url: '/ru/cities',
    siteName: 'ФОП Помощник',
  },
};

export default function RuCitiesPage() {
  const sortedCities = [...ruCitiesData].sort((a, b) => b.population - a.population);
  const regions = Array.from(new Set(ruCitiesData.map((city) => city.region))).sort((a, b) =>
    a.localeCompare(b, 'ru')
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    inLanguage: 'ru-UA',
    name: 'ФОП в Городах Украины',
    description: 'Информация, калькуляторы налогов и документы для предпринимателей во всех городах Украины',
    url: 'https://www.fop-help.com/ru/cities',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Главная',
          item: 'https://www.fop-help.com/ru',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Города',
          item: 'https://www.fop-help.com/ru/cities',
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1">
        <section className="py-12 md:py-20 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4 text-primary">
                <MapPin className="h-10 w-10" />
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                ФОП в Городах Украины
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
                Бесплатные инструменты и документы для предпринимателей в {ruCitiesData.length}+ городах Украины.
                Калькуляторы налогов 2027, конструктор договоров и экспертные советы для вашего бизнеса.
              </p>

              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>{ruCitiesData.length} городов</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{regions.length} регионов</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Выберите свой город
                </h2>
                <p className="text-muted-foreground">
                  Нажмите на свой город, чтобы получить информацию о предпринимательстве, налогах ФОП 2027 и доступных инструментах
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {sortedCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/ru/cities/${city.slug}`}
                    className="group flex flex-col justify-between h-full bg-card border rounded-xl p-4 hover:shadow-lg hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {city.name}
                      </h3>
                      <MapPin className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {city.region}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Население: {city.population.toLocaleString('ru-RU')}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                Города по регионам Украины
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regions.map((region) => {
                  const regionCities = ruCitiesData.filter((city) => city.region === region);
                  return (
                    <div key={region} className="bg-card border rounded-lg p-5">
                      <h3 className="font-semibold text-lg mb-3 text-primary">
                        {region}
                      </h3>
                      <ul className="space-y-2">
                        {regionCities.slice(0, 5).map((city) => (
                          <li key={city.slug}>
                            <Link
                              href={`/ru/cities/${city.slug}`}
                              className="text-sm hover:text-primary hover:underline transition-colors"
                            >
                              {city.name} ({city.population.toLocaleString('ru-RU', { notation: 'compact' })})
                            </Link>
                          </li>
                        ))}
                        {regionCities.length > 5 && (
                          <li className="text-sm text-muted-foreground">
                            + еще {regionCities.length - 5} городов
                          </li>
                        )}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Почему выбирают ФОП Помощник?
              </h2>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed mb-4">
                  ФОП Помощник — это бесплатная платформа для предпринимателей Украины, которая предоставляет:
                </p>

                <ul className="space-y-2 mb-6">
                  <li>✅ <strong>Калькуляторы налогов 2027</strong> — автоматический расчет единого налога, военного сбора, ЕСВ, зарплаты, пени и отпускных</li>
                  <li>✅ <strong>Конструктор документов (PDF)</strong> — быстрое создание договоров, актов выполненных работ и счетов-фактур</li>
                  <li>✅ <strong>Экспертный блог</strong> — актуальные статьи об изменениях в законодательстве и налогах 2027</li>
                  <li>✅ <strong>Локальная информация</strong> — справка для предпринимателей в каждом городе Украины</li>
                  <li>✅ <strong>100% бесплатно</strong> — без регистрации и скрытых платежей</li>
                </ul>

                <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg my-8">
                  <h3 className="text-xl font-semibold mb-3">💡 Полезная информация</h3>
                  <p className="mb-0">
                    Независимо от того, где вы живете — в Киеве, Львове, Харькове, Одессе, Днепре или любом другом городе Украины —
                    наши инструменты помогут вам эффективно вести бизнес, правильно рассчитывать налоги и
                    создавать юридические документы за считанные минуты.
                  </p>
                </div>

                <h3 className="text-xl font-semibold mt-8 mb-4">Предпринимательство во всех регионах Украины</h3>
                <p className="mb-4">
                  Мы поддерживаем предпринимателей из всех уголков Украины — от мегаполисов до небольших городов.
                  Все калькуляторы и конструкторы документов разработаны с учетом требований украинского законодательства 2027 года.
                </p>

                <p className="mb-4">
                  Выберите свой город из списка выше, чтобы получить локальную информацию о предпринимательстве,
                  налоговых ставках ФОП и доступных бесплатных инструментах.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Готовы начать?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Выберите свой город или перейдите к бесплатным инструментам для предпринимателей
              </p>
              <Link
                href="/ru"
                className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                На главную страницу
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
