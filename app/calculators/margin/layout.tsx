import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор Маржі та Наценки - Розрахунок Прибутку Онлайн 2027",
  description: "★ Розрахунок маржі, наценки та прибутку ★ Різниця між маржею та наценкою ★ Формули розрахунку ★ Безкоштовний онлайн калькулятор для бізнесу",
  keywords: "калькулятор маржі, наценка, прибуток, маржа від продажу, розрахунок маржинальності",
  openGraph: {
    title: "Калькулятор Маржі та Наценки - Розрахунок онлайн",
    description: "Безкоштовний калькулятор маржі, наценки та прибутку для бізнесу",
    url: "/calculators/margin",
  },
  alternates: getBilingualAlternates("/calculators/margin", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор маржі та націнки"
        description="Безкоштовний онлайн-калькулятор маржі, націнки та прибутку для підприємців і торгівлі."
        url="/calculators/margin"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
