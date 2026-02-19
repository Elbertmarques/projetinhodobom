import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RPG - Cadastro de Aventureiro",
  description: "Formulario de cadastro de aventureiros de RPG",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
