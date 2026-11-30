import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { translations, defaultLang, htmlLang } from "@/lib/translations";
import { LANG_STORAGE_KEY } from "@/lib/translations";

const title = "Нұр Болашақ — детский сад";
const description = `${translations.ru.meta.description} ${translations.kk.meta.description}`;

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title,
  description,
  applicationName: "Нұр Болашақ",
  keywords: ["Нұр Болашақ", "детский сад", "балабақша", "Ашық Болашақ", "детский сад 3–4 года", "детский сад 5–6 лет"],
  alternates: siteConfig.siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    title,
    description: translations.ru.meta.description,
    siteName: "Нұр Болашақ",
    locale: "kk_KZ",
    alternateLocale: ["ru_KZ"],
    ...(siteConfig.siteUrl ? { url: "/", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }] } : {}),
  },
  twitter: { card: "summary_large_image", title, description: translations.ru.meta.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

/** Структурированные данные — только подтверждённая информация */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: "Нұр Болашақ",
  alternateName: ["Детский сад «Нұр Болашақ»", "«Нұр Болашақ» балабақшасы"],
  legalName: siteConfig.legalName,
  telephone: "+77021359825",
  sameAs: [siteConfig.contacts.instagram],
  ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  availableLanguage: ["ru"],
};

/** Применяет сохранённый пользователем язык до первой отрисовки (без авто-определения) */
const langScript = `(function(){try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l&&l!=='${defaultLang}'&&(l==='kk'||l==='ru')){var d=document.documentElement;d.lang=l;d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1500)}}catch(e){}})();`;

const preloadFonts = [
  "/fonts/nunito-cyrillic-wght-normal.woff2",
  "/fonts/nunito-cyrillic-ext-wght-normal.woff2",
  "/fonts/rubik-cyrillic-wght-normal.woff2",
  "/fonts/rubik-cyrillic-ext-wght-normal.woff2",
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={htmlLang[defaultLang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        {preloadFonts.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
