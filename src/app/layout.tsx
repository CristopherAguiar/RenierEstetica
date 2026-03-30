import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Renier Estética - SAAS",
  description: "Sistema de gestão para clínica estética",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="h-full" style={{ backgroundColor: '#0A0A0F', color: '#F8F8FF' }}>
        {children}
      </body>
    </html>
  );
}
