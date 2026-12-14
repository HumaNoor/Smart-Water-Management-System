import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AquaSense | Smart Water Management",
  description: "An interactive water tank simulator grounded in Real Analysis.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}