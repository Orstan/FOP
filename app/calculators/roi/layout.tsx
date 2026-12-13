import { getBilingualAlternates } from "@/lib/i18n-routes";
import { Metadata } from "next";
import { ToolStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "ROI Калькулятор - Повернення Інвестицій Онлайн 2027",
  description: "★ Розрахунок ROI (Return on Investment) ★ Оцінка ефективності інвестицій ★ Чистий прибуток ★ Безкоштовний онлайн калькулятор для підприємців",
  keywords: "ROI калькулятор, повернення інвестицій, розрахунок ROI, ефективність інвестицій, прибутковість",
  openGraph: {
    title: "ROI Калькулятор - Повернення інвестицій онлайн",
    description: "Безкоштовний калькулятор ROI для оцінки ефективності інвестицій",
    url: "/calculators/roi",
  },
  alternates: getBilingualAlternates("/calculators/roi", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToolStructuredData
        name="ROI Калькулятор (повернення інвестицій)"
        description="Безкоштовний онлайн-калькулятор окупності інвестицій (ROI) для бізнесу та маркетингу."
        url="/calculators/roi"
        category="FinanceApplication"
      />
      {children}
    </>
  );
}
