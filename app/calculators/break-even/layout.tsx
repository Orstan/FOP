import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Break-Even Калькулятор - Точка Беззбитковості Онлайн 2027",
  description: "★ Розрахунок точки беззбитковості бізнесу ★ Мінімальний обсяг продажів ★ Маржинальний дохід ★ Безкоштовний онлайн калькулятор для підприємців",
  keywords: "калькулятор беззбитковості, break-even point, точка беззбитковості, розрахунок окупності бізнесу",
  openGraph: {
    title: "Break-Even Калькулятор - Точка беззбитковості онлайн",
    description: "Безкоштовний калькулятор точки беззбитковості для планування бізнесу",
    url: "/calculators/break-even",
  },
  alternates: getBilingualAlternates("/calculators/break-even", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Break-Even калькулятор точки беззбитковості"
        description="Безкоштовний онлайн-калькулятор точки беззбитковості для планування продажів і бізнесу."
        url="/calculators/break-even"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
