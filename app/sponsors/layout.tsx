import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Меценати та Підтримка Проєкту | ФОП Помічник",
  description: "Підтримайте розвиток безкоштовної платформи для українських підприємців ФОП Помічник. Список наших меценатів та партнерів.",
  alternates: {
    canonical: "/sponsors",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
