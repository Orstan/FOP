import { Metadata } from "next";
import { Mail, MessageSquare, Send } from "lucide-react";
import { getBilingualAlternates } from "@/lib/i18n-routes";
import { FAQStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Контакты и Частые вопросы — ФОП Помощник",
  description:
    "Свяжитесь с командой ФОП Помощник: вопросы, предложения, обратная связь и ответы на частые вопросы о калькуляторах и документах для ФОП Украины.",
  openGraph: {
    title: "Контакты и Частые вопросы — ФОП Помощник",
    description: "Обратная связь и ответы на популярные вопросы о платформе ФОП Помощник",
    url: "/ru/contact",
    locale: "ru_UA",
  },
  alternates: getBilingualAlternates("/contact", "ru"),
};

const CONTACT_FAQS = [
  {
    question: "Сохраняются ли мои данные на сервере?",
    answer:
      "Нет! Все расчеты и генерация PDF-документов происходят исключительно в вашем браузере. Мы не сохраняем и не передаем ваши персональные данные или реквизиты.",
  },
  {
    question: "Могу ли я использовать сгенерированные документы юридически?",
    answer:
      "Да! Все шаблоны соответствуют действующему законодательству Украины, а итоговые PDF формируются на государственном украинском языке по стандартам ГНС и банков. Для особо крупных сделок рекомендуем дополнительную проверку юристом.",
  },
  {
    question: "Актуальны ли калькуляторы налогов?",
    answer:
      "Да! Мы постоянно обновляем калькуляторы в соответствии с изменениями налогового законодательства Украины. Все расчеты актуальны на 2027 год (с возможностью переключения на 2026 год).",
  },
  {
    question: "Как предложить новую функцию или шаблон документа?",
    answer:
      "Напишите нам на email или в Telegram с описанием нужного калькулятора или договора. Мы рассматриваем все обращения и добавляем самые востребованные инструменты.",
  },
];

export default function RuContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <FAQStructuredData questions={CONTACT_FAQS} />

      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
            Контакты и частые вопросы
          </h1>
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300">
            Мы всегда рады вашим вопросам, отзывам и предложениям
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Email</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Пишите нам на почту</p>
                </div>
              </div>
              <a
                href="mailto:support@fop-help.com"
                className="text-base sm:text-lg text-blue-600 dark:text-blue-400 hover:underline font-medium break-all"
              >
                support@fop-help.com
              </a>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4">
              Отвечаем в течение 24 часов в рабочие дни
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Telegram</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Быстрая связь</p>
                </div>
              </div>
              <a
                href="https://t.me/fophelp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                @fophelp
              </a>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4">
              Самый быстрый способ связи по срочным вопросам и размещению на Доске почета
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-5 sm:p-8 md:p-12 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-5 sm:mb-6">
            Частые вопросы
          </h2>

          <div className="space-y-5 sm:space-y-6">
            {CONTACT_FAQS.map((faq, idx) => {
              const borders = [
                "border-green-500",
                "border-purple-500",
                "border-orange-500",
                "border-red-500",
              ];
              return (
                <div key={idx} className={`border-l-4 ${borders[idx % borders.length]} pl-4 sm:pl-6 py-1.5`}>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">{faq.answer}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-xl p-5 sm:p-8 md:p-12">
          <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
            <Send className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Есть предложение?</h2>
              <p className="text-sm sm:text-base text-blue-100">Мы всегда открыты к улучшениям</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-4 sm:p-6 mb-6">
            <p className="text-base sm:text-lg mb-4">
              Мы ценим каждый отзыв. Если у вас есть идеи, как сделать ФОП Помощник еще полезнее — напишите нам!
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-blue-100">
              <li>✅ Новые калькуляторы</li>
              <li>✅ Дополнительные шаблоны документов</li>
              <li>✅ Темы для блога 2027</li>
              <li>✅ Улучшения интерфейса</li>
              <li>✅ Сообщения об ошибках</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="mailto:support@fop-help.com"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Написать на Email
            </a>
            <a
              href="https://t.me/fophelp"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur text-white border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Telegram чат
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
