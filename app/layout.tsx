import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import FloatingAssistant from "@/components/FloatingAssistant";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "希望之光｜第28屆學生代表會候選內閣",
    template: "%s｜希望之光",
  },
  description: site.intro,
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-HK">
      <body>
        <a className="skip-link" href="#main-content">
          跳至主要內容
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <FloatingAssistant />
      </body>
    </html>
  );
}
