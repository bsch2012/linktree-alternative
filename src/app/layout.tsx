import type { Metadata } from "next";
import "./globals.css";
import { siteConfig, withBasePath } from "@/config/site.config";

export const metadata: Metadata = {
  title: siteConfig.metadata.title,
  description: siteConfig.metadata.description,
  icons: {
    icon: [{ url: withBasePath(siteConfig.metadata.favicon) }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
