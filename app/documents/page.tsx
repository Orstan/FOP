import { getBilingualAlternates } from "@/lib/i18n-routes";
import Link from "next/link";
import { FileText, Download, FileSignature, Receipt, Home, ShoppingCart, Hammer, Briefcase, HandCoins, ShoppingBag, ShieldCheck, Building2, Award, Truck, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Безкоштовний Конструктор Документів для ФОП - Договори, Акти, Рахунки 2027",
  description: "★ Створюйте юридичні документи за 2 хвилини ★ Договір надання послуг ★ Акт виконаних робіт ★ Рахунок-фактура (Invoice) ★ Договір оренди ★ Актуальні шаблони 2027 року для українських підприємців",
  keywords: "договір для ФОП 2027, акт виконаних робіт зразок 2027, рахунок-фактура, договір надання послуг, конструктор договорів, документи для бізнесу",
  openGraph: {
    title: "Конструктор Документів для ФОП - Договори та Акти онлайн",
    description: "Безкоштовне створення професійних документів для підприємців за 2 хвилини",
    url: "/documents",
  },
  alternates: getBilingualAlternates("/documents", "uk"),
};

export default function DocumentsPage() {
  const documents = [
    {
      title: "Договір надання послуг",
      description: "Універсальний договір для ФОП 3 групи на надання послуг",
      icon: FileSignature,
      href: "/documents/contract",
    },
    {
      title: "Акт виконаних робіт",
      description: "Акт приймання-передачі виконаних робіт або наданих послуг",
      icon: FileText,
      href: "/documents/act",
    },
    {
      title: "Рахунок-фактура (Invoice)",
      description: "Двомовний рахунок для експорту послуг (UA/EN)",
      icon: Receipt,
      href: "/documents/invoice",
    },
    {
      title: "Договір оренди житла",
      description: "Договір найму житлового приміщення",
      icon: Home,
      href: "/documents/rent",
    },
    {
      title: "Договір купівлі-продажу",
      description: "Продаж товарів між ФОП та клієнтом",
      icon: ShoppingCart,
      href: "/documents/sale",
    },
    {
      title: "Договір підряду",
      description: "Будівельні та ремонтні роботи",
      icon: Hammer,
      href: "/documents/construction",
    },
    {
      title: "Трудовий договір / ЦПД",
      description: "Оформлення найму працівників",
      icon: Briefcase,
      href: "/documents/employment",
    },
    {
      title: "Договір позики",
      description: "Позика грошей між фізособами",
      icon: HandCoins,
      href: "/documents/loan",
    },
    {
      title: "Договір комісії",
      description: "Продаж через посередника (дропшипінг)",
      icon: ShoppingBag,
      href: "/documents/commission",
    },
    {
      title: "Договір NDA",
      description: "Про нерозголошення конфіденційної інформації",
      icon: ShieldCheck,
      href: "/documents/nda",
    },
    {
      title: "Оренда нежитлового приміщення",
      description: "Оренда офісу, магазину, складу",
      icon: Building2,
      href: "/documents/commercial-rent",
    },
    {
      title: "Договір франшизи",
      description: "Передача прав на бізнес-модель",
      icon: Award,
      href: "/documents/franchise",
    },
    {
      title: "Договір перевезення",
      description: "Доставка вантажу",
      icon: Truck,
      href: "/documents/transportation",
    },
    {
      title: "Договір зберігання",
      description: "Складські послуги",
      icon: Package,
      href: "/documents/storage",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-6xl">
        <div className="mb-8 sm:mb-12 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-4">
            Конструктор документів
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300">
            Створіть професійний документ за 2 хвилини. Безкоштовно та без реєстрації
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {documents.map((doc) => (
            <Card
              key={doc.href}
              className="h-full flex flex-col justify-between dark:bg-gray-900 border-2 transition-all hover:shadow-lg hover:border-blue-600 dark:hover:border-blue-400"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-3">
                  <doc.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg sm:text-xl">{doc.title}</CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={doc.href}>
                    <Download className="mr-2 h-4 w-4" />
                    Створити документ
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-12">
          <Card className="h-full dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Швидко</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Заповніть просту форму та отримайте готовий документ за 2 хвилини
              </p>
            </CardContent>
          </Card>
          <Card className="h-full dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Професійно</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Всі шаблони перевірені юристами та відповідають законодавству України
              </p>
            </CardContent>
          </Card>
          <Card className="h-full dark:bg-gray-900">
            <CardHeader>
              <CardTitle className="text-lg">Безкоштовно</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Створюйте необмежену кількість документів без плати та реєстрації
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
