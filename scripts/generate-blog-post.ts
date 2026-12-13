import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Список тем для генерації статей про ФОП на 2027 рік
interface BlogTopic {
  title: string;
  keywords: string[];
  category: string;
  context?: string;
}

const blogTopics: BlogTopic[] = [
  {
    title: "Ліміти доходу ФОП 2027: як не злетіти зі спрощеної системи",
    keywords: ["ліміти ФОП 2027", "перевищення ліміту ФОП", "спрощена система 2027"],
    category: "Податки"
  },
  {
    title: "ЄСВ для ФОП у 2027 році: суми, пільги та штрафи",
    keywords: ["ЄСВ ФОП 2027", "мінімальний ЄСВ 2027", "пільги ЄСВ 2027"],
    category: "Податки"
  },
  {
    title: "Як відкрити ФОП у 2027 році через Дію: покрокова інструкція",
    keywords: ["відкрити ФОП 2027", "ФОП через Дію 2027", "реєстрація ФОП 2027"],
    category: "Реєстрація"
  },
  {
    title: "Як закрити ФОП у 2027 році онлайн: повний чекліст",
    keywords: ["закрити ФОП 2027", "ліквідація ФОП 2027", "припинення ФОП через Дію"],
    category: "Реєстрація"
  },
  {
    title: "РРО та ПРРО для ФОП у 2027 році: кому обов'язково та які штрафи",
    keywords: ["ПРРО для ФОП 2027", "касовий апарат ФОП 2027", "штрафи РРО 2027"],
    category: "РРО"
  },
  {
    title: "Як ФОП працювати з іноземними клієнтами та Upwork у 2027 році",
    keywords: ["ФОП іноземні клієнти 2027", "Upwork ФОП 2027", "експорт послуг 2027"],
    category: "Міжнародний бізнес"
  },
  {
    title: "Гранти для ФОП та бізнесу у 2027 році: програма Власна справа",
    keywords: ["гранти для ФОП 2027", "Власна справа 2027", "грант від Дії 2027"],
    category: "Фінанси"
  },
  {
    title: "Декретні та лікарняні для ФОП у 2027 році: розрахунок виплат",
    keywords: ["декретні ФОП 2027", "лікарняні ФОП 2027", "соціальні виплати ФОП"],
    category: "Соціальний захист"
  },
  {
    title: "ФОП на загальній системі оподаткування у 2027 році",
    keywords: ["загальна система ФОП 2027", "ПДФО ФОП 2027", "військовий збір загальна система"],
    category: "Податки"
  },
  {
    title: "Податкові перевірки ФОП у 2027 році: кого перевіряють та як підготуватись",
    keywords: ["податкова перевірка ФОП 2027", "перевірки ДПС 2027", "мораторій на перевірки"],
    category: "Податки"
  },
  {
    title: "Штрафи за несвоєчасну сплату податків і ЄСВ для ФОП у 2027 році",
    keywords: ["штрафи ФОП 2027", "пеня за несплату податків 2027", "штраф за ЄСВ"],
    category: "Податки"
  },
  {
    title: "Зміна групи оподаткування та КВЕД ФОП у 2027 році",
    keywords: ["змінити групу ФОП 2027", "додати КВЕД 2027", "перехід на 3 групу"],
    category: "Реєстрація"
  },
  {
    title: "Найкращі банки для ФОП у 2027 році: Монобанк, ПриватБанк, ПУМБ",
    keywords: ["банк для ФОП 2027", "Монобанк ФОП 2027", "ПриватБанк ФОП 2027"],
    category: "Банки"
  },
  {
    title: "Податкові канікули та пільги для ФОП у 2027 році",
    keywords: ["податкові канікули ФОП 2027", "пільги для ФОП 2027", "відпустка ФОП 2027"],
    category: "Податки"
  },
  {
    title: "ФОП та криптовалюта у 2027 році: правила оподаткування та виводу коштів",
    keywords: ["ФОП криптовалюта 2027", "оподаткування крипти Україна 2027", "USDT ФОП"],
    category: "Фінанси"
  },
  {
    title: "Бухгалтерські сервіси та програми для ФОП у 2027 році: огляд",
    keywords: ["програми для ФОП 2027", "автоматизація обліку ФОП", "бухгалтерія онлайн"],
    category: "Бухгалтерія"
  },
  {
    title: "Як ФОП офіційно найняти працівника у 2027 році: податки та зарплата",
    keywords: ["наймані працівники ФОП 2027", "мінімальна зарплата 2027", "податки із зарплати 2027"],
    category: "Кадри"
  },
  {
    title: "Фінансовий моніторинг банків для ФОП у 2027 році: як уникнути блокування",
    keywords: ["фінмоніторинг ФОП 2027", "блокування рахунку ФОП", "ліміти переказів 2027"],
    category: "Банки"
  },
  {
    title: "Додаткова винагорода 10 000 грн військовослужбовцям (роз'яснення наказу МОУ №232)",
    keywords: ["10 000 грн військовим", "додаткова винагорода", "наказ 232", "виплати ЗСУ", "роз'яснення 10000"],
    category: "Військове право",
    context: "Виплата 10 000 грн згідно з наказом МОУ №232 НЕ виплачується за час лікування, ВЛК або звільнення від обов'язків за станом здоров'я. Курсантам під час базової підготовки в навчальних центрах не виплачується (але виплачується, якщо підготовка проходить безпосередньо у бригаді). Не виплачується після СЗЧ, поки військовий у розпорядженні командира. Виплачується під час одиночних відряджень. Виплата оформлюється рапортом командира підрозділу, копії документів додавати не обов'язково."
  },
  {
    title: "Мобілізація ФОП у 2027 році: що робити з податками та бізнесом",
    keywords: ["мобілізація ФОП 2027", "податки мобілізованого ФОП 2027"],
    category: "Військове право"
  },
  {
    title: "Бронювання працівників ФОП у 2027 році: правила та умови",
    keywords: ["бронювання працівників ФОП 2027", "бронювання від мобілізації 2027"],
    category: "Військове право"
  },
  {
    title: "Військовий облік для ФОП у 2027 році: правила та штрафи",
    keywords: ["військовий облік ФОП 2027", "штрафи за військовий облік"],
    category: "Військове право"
  },
  {
    title: "Статус УБД для ФОП у 2027 році: пільги на податки та ведення бізнесу",
    keywords: ["пільги УБД ФОП 2027", "статус УБД підприємцям"],
    category: "Військове право"
  },
  {
    title: "Запит від податкової про надання пояснень у 2027 році: як відповідати ФОП",
    keywords: ["запит податкової 2027", "пояснення для ДПС"],
    category: "Юридичні питання"
  },
  {
    title: "Реклама у блогерів: як ФОП правильно оформити витрати у 2027 році",
    keywords: ["витрати на рекламу ФОП", "договір з блогером 2027"],
    category: "Бухгалтерія"
  },
  {
    title: "Як ФОП приймати оплату з-за кордону у 2027 році: Payoneer, PaySera, Wise",
    keywords: ["Payoneer ФОП 2027", "Wise для ФОП 2027", "оплата з-за кордону"],
    category: "Міжнародний бізнес"
  },
  {
    title: "Акти наданих послуг для ФОП у 2027 році: коли вони обов'язкові",
    keywords: ["акт наданих послуг 2027", "первинна документація ФОП"],
    category: "Бухгалтерія"
  }
];

// Шаблон для генерації статті у форматі JSX
const generateBlogPostPrompt = (topic: BlogTopic) => `
Створи SEO-оптимізовану статтю для блогу про ФОП (фізичні особи-підприємці) в Україні.

Тема: ${topic.title}
Категорія: ${topic.category}
Ключові слова: ${topic.keywords.join(', ')}${topic.context ? '\n\nДодатковий контекст (обов\'язково використай ці факти у статті):\n' + topic.context : ''}

ВАЖЛИВО: Стаття має бути у форматі JSX (React) з HTML-тегами. НЕ використовуй Markdown!

Формат відповіді - ТІЛЬКИ JSX код (без блоків коду, без коментарів, без пояснень).
Використовуй ТІЛЬКИ такі HTML-теги:
- <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-12 mb-6"> для заголовків секцій
- <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mt-8 mb-4"> для підзаголовків
- <p className="text-gray-700 dark:text-gray-300 mb-4"> для абзаців
- <ul className="space-y-2 mb-6"> та <li className="flex items-start gap-2"><span className="text-blue-600">•</span><span> для списків
- <strong> для жирного тексту
- <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg"> для блоків-порад
- <div className="bg-yellow-50 dark:bg-yellow-950/30 border-l-4 border-yellow-500 p-6 mb-8 rounded-r-lg"> для попереджень

Структура статті:
1. Вступний абзац (2-3 речення, що пояснюють тему)
2. 4-6 основних секцій з h2 заголовками
3. Практичні поради та покрокові інструкції
4. Переваги та недоліки (якщо застосовно)
5. Висновок

Вимоги до контенту:
- Обсяг: 1500-2000 слів
- Мова: українська
- Актуальна інформація на 2027 рік. Обов'язково використовуй точні показники проєкту Держбюджету-2027 (№16000):
  * Мінімальна зарплата з 01.01.2027: 9 546 грн/міс (57,50 грн/год)
  * Прожитковий мінімум для працездатних осіб: 3 691 грн
  * Мінімальний ЄСВ (22%): 2 100,12 грн/міс (6 300,36 грн/кв, 25 201,44 грн/рік), макс. база 20 МЗП (190 920 грн, макс. ЄСВ 42 002,40 грн)
  * Військовий збір: ФОП 1-2 груп — 954,60 грн/міс (10% МЗП), ФОП 3 групи — 1% від доходу, працівники — 5%
  * Єдиний податок: 1 група — до 369,10 грн (10% прожиткового мінімуму), 2 група — до 1 909,20 грн (20% МЗП), 3 група — 5% (або 3% + ПДВ)
  * Ліміти річного доходу ФОП у 2027: 1 група — 1 594 182 грн (167 МЗП), 2 група — 7 961 364 грн (834 МЗП), 3 група — 11 140 182 грн (1167 МЗП)
  * Облікова ставка НБУ: 16,5%
- Практичні поради для підприємців
- Природне використання ключових слів
- НЕ використовуй символи > та < в тексті (тільки в тегах). Замість > пиши &gt; а замість < пиши &lt;
- НЕ використовуй лапки " в тексті, пиши &laquo; та &raquo;
- className атрибути мають бути саме такими як показано вище
- Кожен тег має бути правильно закритий
- НЕ додавай посилання на зовнішні сайти

Надай ТІЛЬКИ JSX код без огортання у блоки коду.
`;

// Функція для генерації slug зі заголовка
function generateSlug(title: string): string {
  const translitMap: { [key: string]: string } = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 'л': 'l',
    'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ь': '', 'ю': 'yu',
    'я': 'ya'
  };

  return title
    .toLowerCase()
    .split('')
    .map(char => translitMap[char] || char)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 60);
}

// Функція для витягування description з контенту (перший абзац тексту)
function extractDescription(content: string): string {
  // Шукаємо текст в першому <p> тезі
  const match = content.match(/<p[^>]*>([^<]+)<\/p>/);
  if (match && match[1]) {
    return match[1].replace(/&laquo;/g, '"').replace(/&raquo;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').substring(0, 155);
  }
  // Fallback: беремо перші 155 символів без HTML тегів
  return content.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().substring(0, 155);
}

// Функція для створення React компонента статті
function createBlogPostComponent(
  title: string,
  slug: string,
  content: string,
  keywords: string[],
  category: string,
  readTime: string
): string {
  const description = extractDescription(content).replace(/"/g, '\\"').replace(/\n/g, ' ');
  const dateStr = new Date().toLocaleDateString('uk-UA', { year: 'numeric', month: 'long', day: 'numeric' });
  
  return `import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "${title} | ФОП Помічник 2027",
  description: "${description}",
  keywords: [
    ${keywords.map(k => `"${k}"`).join(',\n    ')}
  ],
  openGraph: {
    title: "${title}",
    description: "${description}",
    type: "article",
    url: "/blog/${slug}",
  },
  alternates: {
    canonical: "/blog/${slug}",
  },
};

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto max-w-4xl px-4 py-12">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <div className="mb-8">
            <Link 
              href="/blog" 
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium no-underline"
            >
              &larr; Назад до блогу
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            ${title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-8 not-prose">
            <time>Оновлено: ${dateStr}</time>
            <span>&bull;</span>
            <span>Читання: ${readTime}</span>
          </div>

          ${content}

          <div className="grid md:grid-cols-2 gap-4 not-prose mt-12">
            <Card className="dark:bg-gray-900">
              <CardHeader>
                <CardTitle>Інші статті</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <Link href="/blog">
                    Всі статті блогу
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="dark:bg-gray-900">
              <CardHeader>
                <CardTitle>Калькулятори</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full" asChild>
                  <Link href="/calculators">
                    Розрахувати податки
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </article>
      </main>
    </div>
  );
}
`;
}

// Функція для отримання списку вже існуючих slug-ів
function getExistingSlugs(): string[] {
  const blogDir = path.join(process.cwd(), 'app', 'blog');
  if (!fs.existsSync(blogDir)) return [];
  return fs.readdirSync(blogDir).filter(item => {
    const itemPath = path.join(blogDir, item);
    return fs.statSync(itemPath).isDirectory() && item !== 'page.tsx';
  });
}

// Основна функція генерації статті
async function generateBlogPost() {
  try {
    // Отримуємо існуючі slug-и
    const existingSlugs = getExistingSlugs();
    console.log(`📂 Існуючих статей: ${existingSlugs.length}`);

    // Фільтруємо теми — тільки ті, для яких ще не створено статтю
    const availableTopics = blogTopics.filter(topic => {
      const slug = generateSlug(topic.title);
      return !existingSlugs.includes(slug);
    });

    if (availableTopics.length === 0) {
      console.log('⚠️ Всі теми вже використані! Додайте нові теми до списку.');
      return { success: false, reason: 'no_topics' };
    }

    console.log(`📋 Доступних тем: ${availableTopics.length}`);

    // Вибираємо випадкову тему з доступних
    const randomTopic = availableTopics[Math.floor(Math.random() * availableTopics.length)];
    console.log(`🎯 Генеруємо статтю: ${randomTopic.title}`);

    // Генеруємо контент через OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Ти експерт з українського законодавства для підприємців (ФОП). Генеруєш статті виключно у форматі JSX з HTML-тегами. НІКОЛИ не використовуй Markdown синтаксис (# ## ### - * і т.д.). Завжди повертай тільки валідний JSX код з className атрибутами."
        },
        {
          role: "user",
          content: generateBlogPostPrompt(randomTopic)
        }
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    let content = completion.choices[0].message.content || '';
    // Очищуємо від можливих markdown code block маркерів
    content = content.replace(/^```[a-z]*\n?/gm, '').replace(/```$/gm, '').trim();
    // Видаляємо будь-які markdown заголовки якщо AI все ж їх додав
    content = content.replace(/^#{1,6}\s+.+$/gm, '');
    console.log(`✅ Контент згенеровано (${content.length} символів)`);

    // Створюємо slug та директорію
    const slug = generateSlug(randomTopic.title);
    const blogDir = path.join(process.cwd(), 'app', 'blog', slug);

    // Повторна перевірка на випадок race condition (два паралельні запуски)
    if (fs.existsSync(path.join(blogDir, 'page.tsx'))) {
      console.log(`⚠️ Стаття з slug '${slug}' вже існує. Пропускаємо.`);
      return { success: false, reason: 'already_exists', slug };
    }
    
    if (!fs.existsSync(blogDir)) {
      fs.mkdirSync(blogDir, { recursive: true });
    }

    // Оцінюємо час читання (приблизно 200 слів на хвилину)
    const wordCount = content.split(/\s+/).length;
    const readTime = `${Math.ceil(wordCount / 200)} хв`;

    // Створюємо файл компонента
    const componentCode = createBlogPostComponent(
      randomTopic.title,
      slug,
      content,
      randomTopic.keywords,
      randomTopic.category,
      readTime
    );

    const pagePath = path.join(blogDir, 'page.tsx');
    fs.writeFileSync(pagePath, componentCode, 'utf-8');
    console.log(`📝 Створено файл: ${pagePath}`);

    // Оновлюємо список блогів
    await updateBlogList(randomTopic, slug, readTime);

    // Оновлюємо sitemap
    await updateSitemap(slug);

    console.log(`🎉 Стаття успішно створена: /blog/${slug}`);
    return { success: true, slug, title: randomTopic.title };

  } catch (error) {
    console.error('❌ Помилка генерації статті:', error);
    throw error;
  }
}

// Функція оновлення списку блогів
async function updateBlogList(topic: typeof blogTopics[0], slug: string, readTime: string) {
  const blogPagePath = path.join(process.cwd(), 'app', 'blog', 'page.tsx');
  let content = fs.readFileSync(blogPagePath, 'utf-8');

  const today = new Date().toISOString().split('T')[0];
  const newArticle = `    {
      title: "${topic.title}",
      description: "${topic.keywords[0]} - детальний гайд для підприємців",
      slug: "${slug}",
      date: "${today}",
      readTime: "${readTime}",
      category: "${topic.category}",
      available: true,
    },`;

  // Перевіряємо чи стаття вже є в списку
  if (content.includes(`slug: "${slug}"`)) {
    console.log(`⚠️ Стаття '${slug}' вже є в списку блогів. Пропускаємо.`);
    return;
  }

  // Вставляємо нову статтю на початок масиву articles
  content = content.replace(
    /const articles = \[/,
    `const articles = [\n${newArticle}`
  );

  fs.writeFileSync(blogPagePath, content, 'utf-8');
  console.log('✅ Оновлено список блогів');
}

// Функція оновлення sitemap
async function updateSitemap(slug: string) {
  const sitemapPath = path.join(process.cwd(), 'app', 'sitemap.ts');
  let content = fs.readFileSync(sitemapPath, 'utf-8');

  // Перевіряємо чи slug вже є в sitemap
  if (content.includes(`'${slug}'`)) {
    console.log(`⚠️ Slug '${slug}' вже є в sitemap. Пропускаємо.`);
    return;
  }

  // Додаємо новий slug на початок масиву blogPosts
  content = content.replace(
    /const blogPosts = \[/,
    `const blogPosts = [\n    '${slug}',`
  );

  fs.writeFileSync(sitemapPath, content, 'utf-8');
  console.log('✅ Оновлено sitemap');
}

// Запуск генерації
if (require.main === module) {
  generateBlogPost()
    .then(result => {
      console.log('✨ Генерація завершена успішно!');
      process.exit(0);
    })
    .catch(error => {
      console.error('💥 Помилка:', error);
      process.exit(1);
    });
}

export { generateBlogPost, blogTopics };
