import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parveen Kumar | BIM Professional & Consultant",
  description: "Portfolio of Parveen Kumar, a BIM professional and consultant with 15+ years of experience across architecture, interiors, and structures.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
