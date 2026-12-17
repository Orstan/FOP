import { MetadataRoute } from 'next'
import { getAllCitySlugs } from '@/lib/cities-data'
import { getAllServiceSlugs } from '@/lib/services-data'
import { BILINGUAL_CALCULATOR_SLUGS, BILINGUAL_DOCUMENT_SLUGS, BILINGUAL_BLOG_SLUGS } from '@/lib/i18n-routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.fop-help.com'
  const currentDate = new Date()

  const staticPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sponsors`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ]

  const calculators = [
    'fop-tax',
    'esv',
    'salary',
    'margin',
    'cash-flow',
    'roi',
    'break-even',
    'penalty',
    'vacation',
    'customs',
  ].map((slug) => ({
    url: `${baseUrl}/calculators/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }))

  calculators.unshift({
    url: `${baseUrl}/calculators`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  })

  const documents = [
    'contract',
    'act',
    'invoice',
    'rent',
    'sale',
    'construction',
    'employment',
    'loan',
    'commission',
    'nda',
    'commercial-rent',
    'franchise',
    'transportation',
    'storage',
  ].map((slug) => ({
    url: `${baseUrl}/documents/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }))

  documents.unshift({
    url: `${baseUrl}/documents`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  })

  const blogPosts = [
    'hranty-dlya-fop-ta-biznesu-u-2027-rotsi-prohrama-vlasna-spra',
    'yak-fop-ofitsiyno-naynyaty-pratsivnyka-u-2027-rotsi-podatky-',
    'yak-vidkryty-fop-u-2027-rotsi-cherez-diyu-pokrokova-instrukt',
    'fop-taxes-2027',
    'fop-tax-calendar-2027',
    'military-tax-fop-2027',
    'fop-reporting-2027',
    'swift-perekazy-dlya-fop-valyutnyy-kontrol-2026',
    'yak-fop-vyvesty-valyutu-na-osobystu-kartku-zakonni-sposoby',
    'shtrafy-dlya-fop-u-2026-rotsi-za-shcho-mozhut-pokaraty',
    'yak-zareyestruvaty-prro-checkbox-abo-vchasno-dlya-fop',
    'likvidatsiya-fop-z-borhamy-chy-mozhlyvo-i-yaki-naslidky',
    'mikrohranty-dlya-veteraniv-na-vidkryttya-biznesu-fop-2026',
    'fop-ta-volonterstvo-2026-yak-dopomahaty-zsu-lehal-no',
    'blokuvannya-rakhunkiv-fop-finmonitorynhom-prychyny-ta-yak-ro',
    'ekvayrynh-dlya-internet-mahazynu-fop-wayforpay-liqpay-mono',
    'podatky-dlya-it-fop-u-2026-rotsi-shcho-zminylosya',
    'yaki-kvedy-zaboroneni-dlya-fop-na-sproshcheniy-systemi-2026',
    'pervynna-dokumentatsiya-fop-2026-shcho-pereviryaye-podatkova',
    'chy-mozhe-fop-pratsyuvaty-bez-pechatky-u-2026-rotsi',
    'yesv-dlya-fop-2026-khto-mozhe-ne-platyty-pid-chas-voyennoho-',
    'yak-fop-pereyty-na-zahal-nu-systemu-opodatkuvannya-u-2026-ro',
    'yak-pryzupynyty-diyal-nist-fop-pid-chas-sluzhby-v-zsu',
    'prodazh-tovariv-cherez-instagram-ta-marketpleysy-yak-lehaliz',
    'chy-mozhe-viys-kovosluzhbovets-vidkryty-fop-u-2026-rotsi',
    'yak-otrymaty-vytyah-z-reyestru-platnykiv-yedynoho-podatku-on',
    'dopomoha-sim-yam-zahyblykh-viys-kovosluzhbovtsiv-vyplaty-202',
    'dekretni-vyplaty-dlya-fop-2026-yak-oformyty-ta-otrymaty',
    'dropshypinh-fop-2026-yak-pravyl-no-vesty-oblik-ta-platyty-po',
    'viys-kovyy-zbir-dlya-fop-stavky-ta-pravyla-splaty-2026',
    'rro-dlya-fop-2-hrupy-vynyatky-ta-pravyla',
    'aresht-rakhunkiv-fop-vykonavchoyu-sluzhboyu-u-2026-rotsi',
    'yak-zminyty-kved-fop-onlayn-cherez-diyu',
    'rro-dlya-fop-2026-komu-potriben-obov-yazkovo-ta-yaki-shtrafy',
    'yak-povernuty-pomylkovo-splacheni-podatky-fop',
    'lizynh-dlya-fop-yak-vzyaty-avto-dlya-biznesu',
    'kompensatsiya-za-pratsevlashtuvannya-vpo-ta-veteraniv-u-2026',
    'zed-kontrakt-dlya-fop-zrazok-ta-vymohy-2026',
    'podatkova-perevirka-fop-2026-moratoriy-ta-vynyatky',
    'yak-fop-otrymaty-hrant-vid-diyi-prohrama-vlasna-sprava',
    'vidpustka-dlya-mobilizovanykh-fop-zberezhennya-stazhu',
    'yak-zakryty-fop-onlayn-cherez-diyu-u-2026-rotsi',
    'hroshove-zabezpechennya-viys-kovykh-zsu-2026-ohlyad-zarplat-',
    'yak-pravyl-no-oformyty-dohovir-z-frilanserom-fop',
    'shtrafy-za-nesvoyechasnu-splatu-yesv-ta-yep-u-2026-rotsi',
    'bukhhalters-ki-prohramy-dlya-fop-2026-ohlyad-ta-porivnyannya',
    'fop-ta-kryptovalyuta-yak-lehal-no-pratsyuvaty-z-krypto',
    'onlayn-kasy-dlya-fop-2026-vybir-ta-pidklyuchennya',
    'yak-fop-vidkryty-internet-mahazyn-pokrokova-instruktsiya',
    'yak-fop-otrymaty-kredyt-na-rozvytok-biznesu',
    'elektronnyy-pidpys-dlya-fop-yak-otrymaty-ta-vykorystovuvaty',
    'fop-na-patenti-2026-khto-mozhe-ta-yak-pereyty',
    'podatkovi-kanikuly-dlya-fop-2026-umovy-ta-perevahy',
    'yak-fop-platyty-alimenty-rozrakhunok-ta-nyuansy',
    'franshyza-dlya-fop-yak-vidkryty-biznes-za-franshyzoyu',
    'yak-fop-otrymaty-subsydiyu-vid-derzhavy',
    'yak-fop-naymaty-pratsivnykiv-pokrokova-instruktsiya',
    'strakhuvannya-dlya-fop-vydy-ta-neobkhidnist-u-2026',
    'yak-fop-pratsyuvaty-z-inozemnymy-kliyentamy-u-2026',
    'yak-fop-vesty-oblik-dokhodiv-ta-vytrat',
    'fop-cash-register-2026',
    'fop-sick-leave-2026',
    'fop-maternity-leave-2026',
    'fop-general-tax-system-2026',
    'monobank-fop-2026',
    'privatbank-fop-2026',
    'pumb-bank-fop-2026',
    'yak-vidkryty-fop-2026',
    'choose-fop-group',
    'fop-reporting-2026',
    'close-fop-2026',
    'fop-without-activity',
    'fop-bank-accounts',
    'fop-and-salary',
    'fop-pensions',
    'fop-tax-optimization',
    'fop-taxes-2026',
    'open-fop-diya',
    'upwork-fiverr-2026',
    'contract-mistakes',
    'military-tax-fop-2026',
    'fop-crypto-2026',
    'fop-tax-calendar-2026',
    'fop-grants-2026',
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  blogPosts.unshift({
    url: `${baseUrl}/blog`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  })

  const citySlugs = getAllCitySlugs()
  const cities = citySlugs.map((slug) => ({
    url: `${baseUrl}/cities/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  cities.unshift({
    url: `${baseUrl}/cities`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })

  // Включаємо комбінації місто + послуга лише для ТОП-20 обласних центрів,
  // щоб не розмивати Crawl Budget Google та Bing тисячами шаблонних сторінок
  const topCities = [
    'kyiv', 'kharkiv', 'odesa', 'dnipro', 'lviv', 'zaporizhzhia', 'kryvyi-rih',
    'mykolaiv', 'vinnytsia', 'poltava', 'chernihiv', 'cherkasy', 'khmelnytskyi',
    'chernivtsi', 'zhytomyr', 'sumy', 'rivne', 'ivano-frankivsk', 'ternopil', 'lutsk',
  ].filter((slug) => citySlugs.includes(slug))

  const serviceSlugs = getAllServiceSlugs()
  const cityServices: MetadataRoute.Sitemap = []

  for (const citySlug of topCities) {
    for (const serviceSlug of serviceSlugs) {
      cityServices.push({
        url: `${baseUrl}/cities/${citySlug}/${serviceSlug}`,
        lastModified: currentDate,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })
    }
  }

  // Російськомовна версія (/ru) — головна, 10 калькуляторів, 14 договорів, блог + 6 ключових статей 2027
  const ruPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/ru`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ru/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ru/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ru/sponsors`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/ru/calculators`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...BILINGUAL_CALCULATOR_SLUGS.map((slug) => ({
      url: `${baseUrl}/ru/calculators/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/ru/documents`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...BILINGUAL_DOCUMENT_SLUGS.map((slug) => ({
      url: `${baseUrl}/ru/documents/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/ru/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...BILINGUAL_BLOG_SLUGS.map((slug) => ({
      url: `${baseUrl}/ru/blog/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/ru/cities`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...topCities.map((slug) => ({
      url: `${baseUrl}/ru/cities/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  return [
    ...staticPages,
    ...calculators,
    ...documents,
    ...blogPosts,
    ...ruPages,
    ...cities,
    ...cityServices,
  ]
}
