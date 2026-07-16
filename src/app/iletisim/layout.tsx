import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Dayıoğlu Petrol iletişim formu, telefon ve adres bilgileri.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
