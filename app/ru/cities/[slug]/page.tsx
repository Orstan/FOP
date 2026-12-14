import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getRuCityBySlug, getAllRuCitySlugs } from '@/lib/ru-cities-data';
import { getBilingualAlternates } from '@/lib/i18n-routes';
import { Button } from '@/components/ui/button';
import { Calculator, FileText, BookOpen, MapPin, Users, TrendingUp } from 'lucide-react';

interface RuCityPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllRuCitySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RuCityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getRuCityBySlug(slug);

  if (!city) {
    return {
      title: 'Город не найден',
    };
  }

  const title = `ФОП в городе ${city.name} — Калькуляторы, Документы и Налоги 2027`;
  const description = `Бесплатные сервисы для ФОП в городе ${city.name}, ${city.region}. ⚡ Калькуляторы налогов 2027 ⚡ Конструктор договоров PDF ⚡ Акты и счета ⚡ Советы предпринимателям. Население: ${city.population.toLocaleString('ru-RU')}.`;

  return {
    title,
    description,
    keywords: [
      `ФОП ${city.name}`,
      `предприниматель ${city.name}`,
      `открыть ФОП ${city.name}`,
      `налоги ФОП ${city.name} 2027`,
      `калькулятор налогов ${city.name}`,
      `договор ${city.name}`,
      `ЕСВ ${city.name}`,
      `документы для бизнеса ${city.name}`,
      `${city.region}`,
      `бизнес ${city.name}`,
      `ФОП 3 группа ${city.name}`,
      `единый налог ${city.name}`,
    ],
    alternates: getBilingualAlternates(`/cities/${slug}`, 'ru'),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'ru_UA',
      url: `/ru/cities/${slug}`,
      siteName: 'ФОП Помощник',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `ФОП Помощник — ${city.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RuCityPage({ params }: RuCityPageProps) {
  const { slug } = await params;
  const city = getRuCityBySlug(slug);

  if (!city) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    inLanguage: 'ru-UA',
    name: `ФОП Помощник — ${city.name}`,
    description: `Бесплатные сервисы для предпринимателей в городе ${city.name}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.name,
      addressRegion: city.region,
      addressCountry: 'UA',
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
    },
    url: `https://www.fop-help.com/ru/cities/${slug}`,
    image: 'https://www.fop-help.com/og-image.png',
    priceRange: 'Бесплатно',
    serviceType: ['Калькуляторы налогов', 'Документы для бизнеса', 'Консультации'],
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
            <div className="max-w-4xl mx-auto text-center">
              <nav className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/ru" className="hover:text-primary transition-colors">Главная</Link>
                <span>→</span>
                <Link href="/ru/cities" className="hover:text-primary transition-colors">Города</Link>
                <span>→</span>
                <span className="text-foreground">{city.name}</span>
              </nav>

              <div className="flex items-center justify-center gap-2 mb-4 text-primary">
                <MapPin className="h-8 w-8" />
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                ФОП в городе {city.name}
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-2">
                {city.region}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>Население: {city.population.toLocaleString('ru-RU')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>{city.description}</span>
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-8">
                Бесплатные инструменты и документы для предпринимателей города {city.name}.
                Калькуляторы налогов 2027, конструктор договоров, экспертные статьи — все для вашего бизнеса.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              Инструменты для ФОП в городе {city.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
              <div className="bg-card border rounded-xl p-5 sm:p-6 hover:shadow-lg transition-all flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Calculator className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Калькуляторы</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Расчет налогов ФОП 2027, ЕСВ, зарплаты, пени и отпускных для предпринимателей города {city.name}
                  </p>
                </div>
                <Link href="/ru/calculators">
                  <Button className="w-full">
                    Перейти к калькуляторам
                  </Button>
                </Link>
              </div>

              <div className="bg-card border rounded-xl p-5 sm:p-6 hover:shadow-lg transition-all flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Документы</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Создайте договоры, акты и счета-фактуры (PDF) для вашего бизнеса в городе {city.name}
                  </p>
                </div>
                <Link href="/ru/documents">
                  <Button className="w-full">
                    Создать документ
                  </Button>
                </Link>
              </div>

              <div className="bg-card border rounded-xl p-5 sm:p-6 hover:shadow-lg transition-all flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Блог</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Экспертные статьи о налогах 2027, отчетности и изменениях в законодательстве Украины
                  </p>
                </div>
                <Link href="/ru/blog">
                  <Button className="w-full">
                    Читать статьи
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                Популярные сервисы для ФОП в городе {city.name}
              </h2>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <Link href={`/ru/cities/${city.slug}/fop-tax`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">💰</div>
                  <h3 className="font-semibold mb-1">Налоги ФОП 2027</h3>
                  <p className="text-sm text-muted-foreground">Расчет единого налога и ВС</p>
                </Link>

                <Link href={`/ru/cities/${city.slug}/esv`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">🏥</div>
                  <h3 className="font-semibold mb-1">ЕСВ 2027</h3>
                  <p className="text-sm text-muted-foreground">Расчет социального взноса</p>
                </Link>

                <Link href={`/ru/cities/${city.slug}/contract`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">📄</div>
                  <h3 className="font-semibold mb-1">Договор услуг</h3>
                  <p className="text-sm text-muted-foreground">Конструктор договоров PDF</p>
                </Link>

                <Link href={`/ru/cities/${city.slug}/act`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">📋</div>
                  <h3 className="font-semibold mb-1">Акт работ</h3>
                  <p className="text-sm text-muted-foreground">Генератор актов PDF</p>
                </Link>

                <Link href={`/ru/cities/${city.slug}/invoice`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">🧾</div>
                  <h3 className="font-semibold mb-1">Счет-фактура</h3>
                  <p className="text-sm text-muted-foreground">Создание инвойсов UA/EN</p>
                </Link>

                <Link href={`/ru/cities/${city.slug}/salary`} className="block bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all">
                  <div className="text-2xl mb-2">💵</div>
                  <h3 className="font-semibold mb-1">Зарплата</h3>
                  <p className="text-sm text-muted-foreground">НДФЛ, ВС и ЕСВ работников</p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Предпринимательство в городе {city.name}
              </h2>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed mb-4">
                  <strong>{city.name}</strong> — {city.description} с населением {city.population.toLocaleString('ru-RU')} человек
                  ({city.region}). Город предлагает широкие возможности для развития малого и среднего бизнеса
                  в самых разных сферах экономики.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">Почему стоит открыть ФОП в городе {city.name}?</h3>
                <ul className="space-y-2 mb-6">
                  <li>✅ Упрощенная система налогообложения с понятными фиксированными или процентными ставками</li>
                  <li>✅ Возможность работать с клиентами по всей Украине и за рубежом (экспорт услуг)</li>
                  <li>✅ Быстрая онлайн-регистрация через портал Дия без очередей</li>
                  <li>✅ Удобный онлайн-банкинг для предпринимателей и электронная отчетность</li>
                  <li>✅ Бесплатные онлайн-инструменты для расчета налогов и оформления договоров</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4">Популярные направления ФОП в городе {city.name}</h3>
                <ul className="space-y-2 mb-6">
                  <li>🔹 IT-услуги, разработка ПО и тестирование</li>
                  <li>🔹 Консалтинг, бухгалтерия и бизнес-услуги</li>
                  <li>🔹 Интернет-торговля и продажи на маркетплейсах</li>
                  <li>🔹 Фриланс: дизайн, маркетинг, копирайтинг, SMM</li>
                  <li>🔹 Образовательные услуги, репетиторство и курсы</li>
                  <li>🔹 Строительство, ремонт и бытовые услуги</li>
                  <li>🔹 Грузоперевозки и логистика</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4">Налоги для ФОП в городе {city.name} в 2027 году</h3>
                <p className="mb-4">
                  Предприниматели города {city.name} могут выбрать подходящую группу единого налога в зависимости от вида деятельности
                  и годового дохода (по показателям проекта Госбюджета-2027 — МЗП 9 546 грн, прожиточный минимум 3 691 грн):
                </p>
                <ul className="space-y-2 mb-6">
                  <li><strong>Группа 1:</strong> лимит до 1 594 182 грн/год (167 МЗП), ЕН до 369,10 грн + ВС 954,60 грн + ЕСВ 2 100,12 грн</li>
                  <li><strong>Группа 2:</strong> лимит до 7 961 364 грн/год (834 МЗП), ЕН до 1 909,20 грн + ВС 954,60 грн + ЕСВ 2 100,12 грн</li>
                  <li><strong>Группа 3:</strong> лимит до 11 140 182 грн/год (1167 МЗП), ЕН 5% (или 3% + НДС) + ВС 1% от дохода + ЕСВ 2 100,12 грн</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4">Как открыть ФОП в городе {city.name}?</h3>
                <ol className="space-y-2 mb-6 list-decimal list-inside">
                  <li>Подать заявление онлайн через портал Дия или лично в ЦНАП / ГНС</li>
                  <li>Выбрать группу налогообложения и коды КВЭД</li>
                  <li>Получить выписку из ЕГР и реестра плательщиков единого налога</li>
                  <li>Открыть предпринимательский счет в банке (при необходимости)</li>
                  <li>Вести деятельность, вовремя сдавать отчеты и уплачивать налоги</li>
                </ol>

                <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg my-8">
                  <h3 className="text-xl font-semibold mb-3">💡 Полезные инструменты</h3>
                  <p className="mb-4">
                    Наш сервис предлагает бесплатные инструменты для предпринимателей города {city.name}:
                  </p>
                  <ul className="space-y-2">
                    <li>📊 <Link href="/ru/calculators/fop-tax" className="text-primary hover:underline">Калькулятор налогов ФОП 2027</Link></li>
                    <li>💰 <Link href="/ru/calculators/esv" className="text-primary hover:underline">Калькулятор ЕСВ 2027</Link></li>
                    <li>📄 <Link href="/ru/documents/contract" className="text-primary hover:underline">Конструктор договоров услуг (PDF)</Link></li>
                    <li>📋 <Link href="/ru/documents/act" className="text-primary hover:underline">Генератор актов выполненных работ</Link></li>
                    <li>💼 <Link href="/ru/blog" className="text-primary hover:underline">Экспертные статьи для бизнеса</Link></li>
                  </ul>
                </div>

                <h3 className="text-xl font-semibold mt-8 mb-4">Налоговая служба ({city.region})</h3>
                <p className="mb-4">
                  Для консультаций по регистрации ФОП в городе {city.name}, смене группы налогообложения
                  или подаче деклараций вы можете обратиться в местное отделение ГНС или воспользоваться
                  Электронным кабинетом налогоплательщика онлайн.
                </p>

                <div className="bg-muted p-6 rounded-lg mt-8">
                  <p className="text-center text-lg">
                    <strong>Нужна помощь с документами или налогами?</strong><br />
                    Воспользуйтесь нашими бесплатными инструментами для создания договоров,
                    актов и расчета налогов 2027
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center mt-6">
                    <Link href="/ru/calculators">
                      <Button size="lg">Калькуляторы</Button>
                    </Link>
                    <Link href="/ru/documents">
                      <Button size="lg" variant="outline">Документы</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                ФОП Помощник — ваш надежный партнер в бизнесе
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Предприниматели из города {city.name} и других городов Украины используют наши бесплатные
                инструменты для ежедневной работы.
              </p>
              <Link href="/ru">
                <Button size="lg" variant="outline">
                  На главную страницу
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
