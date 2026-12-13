import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор Податків ФОП 2027 - Розрахунок Єдиного Податку, ВЗ та ЄСВ Онлайн",
  description: "★ Точний розрахунок податків для ФОП всіх груп (1, 2, 3) на 2027 та 2026 рік ★ Єдиний податок + Військовий збір + ЄСВ ★ Актуальні ставки та ліміти 2027 року ★ Безкоштовний онлайн калькулятор",
  keywords: "калькулятор податків ФОП 2027, розрахунок єдиного податку 2027, ЄСВ 2027, військовий збір ФОП 2027, податки ФОП 3 група 2027, ліміти ФОП 2027",
  openGraph: {
    title: "Калькулятор Податків ФОП 2027 - Розрахунок онлайн",
    description: "Безкоштовний калькулятор для розрахунку Єдиного податку, Військового збору та ЄСВ для всіх груп ФОП на 2027 рік",
    url: "/calculators/fop-tax",
  },
  alternates: getBilingualAlternates("/calculators/fop-tax", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор податків ФОП 2027 (1, 2, 3 групи)"
        description="Безкоштовний онлайн-калькулятор єдиного податку, військового збору та ЄСВ для ФОП 1, 2, 3 груп в Україні на 2027 та 2026 роки."
        url="/calculators/fop-tax"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
