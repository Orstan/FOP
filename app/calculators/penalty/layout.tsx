import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Калькулятор Пені та Штрафів 2027 - Розрахунок за ставкою НБУ 16,5%",
  description: "★ Розрахунок податкової та комерційної пені у 2027 році ★ Облікова ставка НБУ 16,5% ★ 120% від ставки НБУ за податками ★ Безкоштовний онлайн калькулятор пені",
  keywords: "калькулятор пені 2027, розрахунок пені податкова 2027, облікова ставка НБУ 16.5, штрафи ФОП 2027",
  openGraph: {
    title: "Калькулятор Пені та Штрафів 2027 - Розрахунок онлайн",
    description: "Безкоштовний калькулятор податкової та договірної пені за актуальною обліковою ставкою НБУ",
    url: "/calculators/penalty",
  },
  alternates: {
    canonical: '/calculators/penalty',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
