import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор Відпускних 2027 - Розрахунок Відпускних Виплат Онлайн",
  description: "★ Точний розрахунок відпускних у 2027 році ★ Середньоденна зарплата ★ Утримання ПДФО 18% та ВЗ 5% ★ Безкоштовний онлайн калькулятор для ФОП і роботодавців",
  keywords: "калькулятор відпускних 2027, розрахунок відпускних Україна 2027, робочі дні 2027, відпускні онлайн",
  openGraph: {
    title: "Калькулятор Відпускних 2027 - Розрахунок онлайн",
    description: "Безкоштовний калькулятор відпускних виплат з урахуванням актуальних податків 2027 року",
    url: "/calculators/vacation",
  },
  alternates: getBilingualAlternates("/calculators/vacation", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор відпускних 2027"
        description="Безкоштовний онлайн-калькулятор відпускних виплат та податків із них в Україні."
        url="/calculators/vacation"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
