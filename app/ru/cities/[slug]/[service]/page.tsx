import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getRuCityBySlug,
  getRuServiceBySlug,
  getAllRuServiceSlugs,
  TOP_CITY_SLUGS,
} from '@/lib/ru-cities-data';
import { getBilingualAlternates } from '@/lib/i18n-routes';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';

interface RuCityServicePageProps {
  params: Promise<{ slug: string; service: string }>;
}

// Статически собираем ТОП-20 областных центров × 24 сервиса (480 страниц),
// а остальные 144 города × 24 сервиса генерируются по запросу и кешируются (ISR)
export async function generateStaticParams() {
  const serviceSlugs = getAllRuServiceSlugs();
  const params: { slug: string; service: string }[] = [];

  for (const citySlug of TOP_CITY_SLUGS) {
    for (const serviceSlug of serviceSlugs) {
      params.push({
        slug: citySlug,
        service: serviceSlug,
      });
    }
  }

  return params;
}

export const dynamicParams = true;
export const revalidate = 2592000;

export async function generateMetadata({ params }: RuCityServicePageProps): Promise<Metadata> {
  const { slug, service } = await params;
  const city = getRuCityBySlug(slug);
  const serviceData = getRuServiceBySlug(service);

  if (!city || !serviceData) {
    return {
      title: 'Страница не найдена',
    };
  }

  const title = `${serviceData.name} для ФОП в городе ${city.name} — Бесплатно онлайн 2027`;
  const description = `${serviceData.title} для предпринимателей в городе ${city.name} (${city.region}). ${serviceData.description} Бесплатные инструменты для бизнеса в Украине.`;

  return {
    title,
    description,
    keywords: [
      `${serviceData.name} ${city.name}`,
      `ФОП ${city.name}`,
      `${serviceData.slug} ${city.name}`,
      `предприниматель ${city.name}`,
      serviceData.name,
      `бизнес ${city.name}`,
      city.region,
      'бесплатно онлайн 2027',
      'калькулятор ФОП',
      'документы ФОП',
    ],
    alternates: getBilingualAlternates(`/cities/${slug}/${service}`, 'ru'),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'ru_UA',
      url: `/ru/cities/${slug}/${service}`,
      siteName: 'ФОП Помощник',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RuCityServicePage({ params }: RuCityServicePageProps) {
  const { slug, service } = await params;
  const city = getRuCityBySlug(slug);
  const serviceData = getRuServiceBySlug(service);

  if (!city || !serviceData) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    inLanguage: 'ru-UA',
    name: `${serviceData.name} для ФОП в городе ${city.name}`,
    description: serviceData.description,
    provider: {
      '@type': 'Organization',
      name: 'ФОП Помощник',
      url: 'https://www.fop-help.com/ru',
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
      addressRegion: city.region,
      addressCountry: 'UA',
    },
    url: `https://www.fop-help.com/ru/cities/${slug}/${service}`,
    priceRange: 'Бесплатно',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1">
        <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/ru" className="hover:text-primary transition-colors">Главная</Link>
                <span>→</span>
                <Link href="/ru/cities" className="hover:text-primary transition-colors">Города</Link>
                <span>→</span>
                <Link href={`/ru/cities/${slug}`} className="hover:text-primary transition-colors">{city.name}</Link>
                <span>→</span>
                <span className="text-foreground">{serviceData.name}</span>
              </nav>

              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-4xl">{serviceData.emoji}</span>
                  <MapPin className="h-6 w-6 text-primary" />
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  {serviceData.name} для ФОП в городе {city.name}
                </h1>

                <p className="text-lg text-muted-foreground mb-6">
                  {serviceData.description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{city.name}, {city.region}</span>
                  </div>
                  <div>•</div>
                  <span>Население: {city.population.toLocaleString('ru-RU')}</span>
                  <div>•</div>
                  <span className="text-green-600 dark:text-green-400 font-medium">100% Бесплатно</span>
                </div>
              </div>

              <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg mb-8">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <ArrowRight className="h-5 w-5" />
                  Воспользуйтесь инструментом прямо сейчас
                </h2>
                <p className="mb-4">
                  Наш бесплатный онлайн-инструмент доступен для всех предпринимателей города {city.name} и всей Украины.
                </p>
                <Link href={serviceData.relatedUrl}>
                  <Button size="lg" className="w-full md:w-auto">
                    {serviceData.emoji} Перейти: {serviceData.name}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                {serviceData.title} в городе {city.name}
              </h2>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed mb-4">
                  Предприниматели города <strong>{city.name}</strong> ({city.region}) могут бесплатно использовать
                  наш инструмент — <strong>{serviceData.title}</strong>. Это удобный онлайн-сервис, который помогает
                  быстро и точно выполнить расчеты или сформировать готовые документы в PDF.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">
                  Почему предприниматели города {city.name} выбирают наш сервис?
                </h3>
                <ul className="space-y-2 mb-6">
                  <li>✅ <strong>100% бесплатно</strong> — без регистрации и скрытых платежей</li>
                  <li>✅ <strong>Быстро и удобно</strong> — готовый результат за считанные минуты</li>
                  <li>✅ <strong>Актуальные данные 2027</strong> — ставки, лимиты и формы обновлены по законодательству 2027 года</li>
                  <li>✅ <strong>Доступ 24/7</strong> — работает с телефона и компьютера</li>
                  <li>✅ <strong>Конфиденциальность</strong> — данные обрабатываются локально в вашем браузере</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4">
                  Как пользоваться инструментом?
                </h3>
                <ol className="space-y-2 mb-6 list-decimal list-inside">
                  <li>Перейдите на страницу инструмента по кнопке выше</li>
                  <li>Введите нужные показатели или реквизиты</li>
                  <li>Нажмите кнопку расчета или создания PDF</li>
                  <li>Получите готовый результат и сохраните документ</li>
                </ol>

                <div className="bg-muted p-6 rounded-lg my-8">
                  <h3 className="text-xl font-semibold mb-4">
                    💡 Полезная информация для предпринимателей города {city.name}
                  </h3>
                  <p className="mb-4">
                    {city.name} — {city.description} с населением {city.population.toLocaleString('ru-RU')} человек.
                    Город активно развивается и предлагает широкие возможности для малого и среднего бизнеса.
                  </p>
                  <p>
                    Для предпринимателей города {city.name} доступны все группы упрощенной системы налогообложения ФОП: 1, 2 и 3 группа.
                    Выберите наиболее выгодный вариант для вашего бизнеса и используйте наши бесплатные калькуляторы для расчетов.
                  </p>
                </div>

                <h3 className="text-xl font-semibold mt-8 mb-4">
                  Дополнительные инструменты для ФОП в городе {city.name}
                </h3>
                <p className="mb-4">
                  Помимо «{serviceData.name}», предприниматели города {city.name} могут воспользоваться другими
                  бесплатными инструментами нашего сервиса:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <Link href={`/ru/cities/${slug}`} className="block">
                  <div className="bg-card border rounded-lg p-4 hover:shadow-lg hover:border-primary/50 transition-all h-full">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h4 className="font-semibold">Все инструменты для города {city.name}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Полный список калькуляторов и конструкторов документов
                    </p>
                  </div>
                </Link>

                <Link href={serviceData.relatedUrl} className="block">
                  <div className="bg-primary/5 border border-primary/30 rounded-lg p-4 hover:shadow-lg hover:border-primary transition-all h-full">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{serviceData.emoji}</span>
                      <h4 className="font-semibold text-primary">Основной инструмент</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {serviceData.title} для всех городов Украины
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Нужна помощь с бизнесом в городе {city.name}?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Изучите все бесплатные калькуляторы, шаблоны документов и статьи для ФОП 2027
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/ru/calculators">
                  <Button size="lg">Все калькуляторы</Button>
                </Link>
                <Link href="/ru/documents">
                  <Button size="lg" variant="outline">Все документы</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
