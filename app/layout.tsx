import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASG — Affiliate Script Generator",
  description: "Workspace kreatif untuk ide dan script affiliate.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}