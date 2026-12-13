import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор ЄСВ 2027 - Розрахунок Єдиного Соціального Внеску для ФОП Онлайн",
  description: "★ Точний розрахунок ЄСВ для ФОП на 2027 та 2026 рік ★ Мінімальний ЄСВ 2 100,12 грн/міс (22% від 9 546 грн) ★ Максимальна база 20 МЗП ★ Безкоштовний онлайн калькулятор",
  keywords: "калькулятор ЄСВ 2027, ЄСВ ФОП 2027, мінімальний ЄСВ 2027, розрахунок ЄСВ онлайн, єдиний соціальний внесок 2027",
  openGraph: {
    title: "Калькулятор ЄСВ 2027 для ФОП - Розрахунок онлайн",
    description: "Безкоштовний калькулятор мінімального та максимального ЄСВ для ФОП у 2027 році",
    url: "/calculators/esv",
  },
  alternates: getBilingualAlternates("/calculators/esv", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор ЄСВ 2027 для ФОП"
        description="Безкоштовний онлайн-калькулятор єдиного соціального внеску (ЄСВ) для ФОП України на 2027 та 2026 роки."
        url="/calculators/esv"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
