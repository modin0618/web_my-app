import "./globals.css";




import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Chat",
  description: "Real-Time Chat Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
