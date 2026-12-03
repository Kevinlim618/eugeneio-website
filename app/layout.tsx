import type { Metadata } from "next";
import "@fontsource-variable/open-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eugeneio | Software Development Agency",
  description: "Eugeneio develops web, mobile, and AI software projects and supports existing engineering teams.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}


