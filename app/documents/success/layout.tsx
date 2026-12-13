import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Документ успішно створено | ФОП Помічник",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
