import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { translations, defaultLang, htmlLang } from "@/lib/translations";
import { LANG_STORAGE_KEY } from "@/lib/translations";
import { asset } from "@/lib/base-path";

const title = "Нұр Болашақ — детский сад";
const description = `${translations.ru.meta.description} ${translations.kk.meta.description}`;

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title,
  description,
  applicationName: "Нұр Болашақ",
  keywords: ["Нұр Болашақ", "детский сад", "балабақша", "Ашық Болашақ", "детский сад 3–4 года", "детский сад 4–5 лет"],
  alternates: siteConfig.siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    title,
    description: translations.ru.meta.description,
    siteName: "Нұр Болашақ",
    locale: "kk_KZ",
    alternateLocale: ["ru_KZ"],
    ...(siteConfig.siteUrl ? { url: "/", images: [{ url: "/images/gallery/main-page.jpeg", width: 1080, height: 780, alt: title }] } : {}),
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

/** Локальные шрифты с полной поддержкой казахского алфавита (пути учитывают basePath) */
const subsets = {
  "cyrillic-ext": "U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
  cyrillic: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
} as const;
const families = [
  { family: "Nunito", file: "nunito", weight: "200 1000" },
  { family: "Rubik", file: "rubik", weight: "300 900" },
];
const fontFaceCss = families
  .flatMap(({ family, file, weight }) =>
    Object.entries(subsets).map(
      ([subset, range]) =>
        `@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:${weight};src:url("${asset(
          `/fonts/${file}-${subset}-wght-normal.woff2`,
        )}") format("woff2-variations");unicode-range:${range};}`,
    ),
  )
  .join("");

const preloadFonts = [
  "/fonts/nunito-cyrillic-wght-normal.woff2",
  "/fonts/nunito-cyrillic-ext-wght-normal.woff2",
  "/fonts/rubik-cyrillic-wght-normal.woff2",
  "/fonts/rubik-cyrillic-ext-wght-normal.woff2",
].map(asset);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={htmlLang[defaultLang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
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
