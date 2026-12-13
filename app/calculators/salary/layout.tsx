import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор Зарплати 2027 - ПДФО, Військовий Збір 5%, ЄСВ Онлайн",
  description: "★ Розрахунок чистої зарплати на руки у 2027 році ★ ПДФО 18% + Військовий збір 5% ★ ЄСВ для роботодавця 22% ★ Мінзарплата 9 546 грн ★ Безкоштовний онлайн калькулятор",
  keywords: "калькулятор зарплати 2027, ПДФО 2027, військовий збір 5%, ЄСВ 2027, чиста зарплата, мінімальна зарплата 2027",
  openGraph: {
    title: "Калькулятор Зарплати 2027 - Розрахунок онлайн",
    description: "Безкоштовний калькулятор зарплати з ПДФО, військовим збором 5% та ЄСВ",
    url: "/calculators/salary",
  },
  alternates: getBilingualAlternates("/calculators/salary", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор зарплати 2027 (ПДФО 18%, ВЗ 5%, ЄСВ 22%)"
        description="Безкоштовний онлайн-калькулятор чистої зарплати на руки та навантаження на роботодавця в Україні у 2027 році."
        url="/calculators/salary"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
