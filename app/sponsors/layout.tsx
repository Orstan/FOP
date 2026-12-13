import { Metadata } from "next";
import { getBilingualAlternates } from "@/lib/i18n-routes";

export const metadata: Metadata = {
  title: "Меценати та Підтримка Проєкту | ФОП Помічник",
  description: "Підтримайте розвиток безкоштовної платформи для українських підприємців ФОП Помічник. Список наших меценатів та партнерів.",
  alternates: getBilingualAlternates("/sponsors", "uk"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
