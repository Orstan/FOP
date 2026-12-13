import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Калькулятор Розмитнення Авто 2027 - Мито, Акциз, ПДВ Онлайн",
  description: "★ Розрахунок вартості розмитнення автомобіля в Україні 2027 ★ Мито 10% ★ Акцизний збір ★ ПДВ 20% ★ Електро без акцизу ★ Безкоштовний онлайн калькулятор",
  keywords: "розмитнення авто Україна 2027, калькулятор розмитнення 2027, мито акциз ПДВ, вартість розмитнення 2027",
  openGraph: {
    title: "Калькулятор Розмитнення Авто 2027 - Розрахунок онлайн",
    description: "Безкоштовний калькулятор вартості розмитнення автомобіля в Україні",
    url: "/calculators/customs",
  },
  alternates: getBilingualAlternates("/calculators/customs", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="Калькулятор розмитнення авто в Україні 2027"
        description="Безкоштовний онлайн-калькулятор мита, акцизу та ПДВ для розмитнення авто в Україні."
        url="/calculators/customs"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
