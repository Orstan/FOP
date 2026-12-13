import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Cash Flow Калькулятор - Грошовий Потік Бізнесу Онлайн 2027",
  description: "★ Розрахунок грошового потоку бізнесу ★ Доходи мінус витрати ★ Рентабельність ★ Типові витрати ФОП ★ Безкоштовний онлайн калькулятор",
  keywords: "калькулятор cash flow, грошовий потік, рентабельність бізнесу, доходи витрати ФОП",
  openGraph: {
    title: "Cash Flow Калькулятор - Грошовий потік онлайн",
    description: "Безкоштовний калькулятор грошового потоку та рентабельності бізнесу",
    url: "/calculators/cash-flow",
  },
  alternates: getBilingualAlternates("/calculators/cash-flow", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Cash Flow калькулятор грошового потоку ФОП"
        description="Безкоштовний онлайн-калькулятор грошового потоку та рентабельності для малого бізнесу та ФОП."
        url="/calculators/cash-flow"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
