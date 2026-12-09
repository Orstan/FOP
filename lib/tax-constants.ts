export type TaxYear = "2027" | "2026";

export interface TaxYearConfig {
  year: TaxYear;
  label: string;
  note: string;
  minWage: number;
  minWageHourly: number;
  livingWageAbleBodied: number; // Прожитковий мінімум для працездатних осіб
  esvRate: number;
  esvMin: number;
  esvMaxBaseMultiplier: number;
  esvMaxBase: number;
  esvMax: number;
  singleTaxGroup1Max: number; // 10% прожиткового мінімуму для працездатних
  singleTaxGroup2Max: number; // 20% мінімальної зарплати
  singleTaxGroup3NoVatRate: number;
  singleTaxGroup3VatRate: number;
  militaryTaxGroup12: number; // 10% мінімальної зарплати
  militaryTaxGroup3Rate: number; // 1% від доходу
  militaryTaxSalaryRate: number; // 5% від зарплати
  pdfoRate: number; // 18%
  limits: {
    group1: number; // 167 МЗП
    group2: number; // 834 МЗП
    group3: number; // 1167 МЗП
  };
  nbuRate: number; // Облікова ставка НБУ
}

export const TAX_CONFIG: Record<TaxYear, TaxYearConfig> = {
  "2027": {
    year: "2027",
    label: "2027 рік",
    note: "За проєктом Держбюджету-2027 (№16000): МЗП 9 546 грн, прожитковий мінімум для працездатних 3 691 грн",
    minWage: 9546,
    minWageHourly: 57.5,
    livingWageAbleBodied: 3691,
    esvRate: 0.22,
    esvMin: 2100.12,
    esvMaxBaseMultiplier: 20,
    esvMaxBase: 190920,
    esvMax: 42002.4,
    singleTaxGroup1Max: 369.1,
    singleTaxGroup2Max: 1909.2,
    singleTaxGroup3NoVatRate: 0.05,
    singleTaxGroup3VatRate: 0.03,
    militaryTaxGroup12: 954.6,
    militaryTaxGroup3Rate: 0.01,
    militaryTaxSalaryRate: 0.05,
    pdfoRate: 0.18,
    limits: {
      group1: 1594182,
      group2: 7961364,
      group3: 11140182,
    },
    nbuRate: 0.165, // 16,5% (чинна з 30.10.2026)
  },
  "2026": {
    year: "2026",
    label: "2026 рік",
    note: "За Держбюджетом-2026: МЗП 8 647 грн, прожитковий мінімум для працездатних 3 328 грн",
    minWage: 8647,
    minWageHourly: 52.0,
    livingWageAbleBodied: 3328,
    esvRate: 0.22,
    esvMin: 1902.34,
    esvMaxBaseMultiplier: 20,
    esvMaxBase: 172940,
    esvMax: 38046.8,
    singleTaxGroup1Max: 332.8,
    singleTaxGroup2Max: 1729.4,
    singleTaxGroup3NoVatRate: 0.05,
    singleTaxGroup3VatRate: 0.03,
    militaryTaxGroup12: 864.7,
    militaryTaxGroup3Rate: 0.01,
    militaryTaxSalaryRate: 0.05,
    pdfoRate: 0.18,
    limits: {
      group1: 1444049,
      group2: 7211598,
      group3: 10091049,
    },
    nbuRate: 0.165, // 16,5% (чинна з 30.10.2026)
  },
};

export const CURRENT_TAX_YEAR: TaxYear = "2027";
