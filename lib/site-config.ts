/**
 * ЕДИНЫЙ КОНФИГУРАЦИОННЫЙ ФАЙЛ САЙТА «Нұр Болашақ»
 * -------------------------------------------------
 * Здесь хранятся все факты о детском саде, контакты, фотографии,
 * документы, кружки и карта. Компоненты берут данные только отсюда.
 *
 * Правило: если информации пока нет — оставляйте `null` или пустой массив.
 * Сайт сам скроет/заменит соответствующий блок аккуратной заглушкой.
 */

export type Lang = "kk" | "ru";
export type Localized = Record<Lang, string>;

export interface Photo {
  /** Путь от папки public, например "/images/gallery/01.webp" */
  src: string;
  alt: Localized;
  /** Реальные размеры файла в пикселях — нужны, чтобы не было скачков вёрстки */
  width: number;
  height: number;
  /** CSS object-position, например "50% 30%" — какая часть фото важнее при обрезке */
  position?: string;
}

export interface DocumentLink {
  title: Localized;
  url: string;
  /** Тип ссылки — влияет только на иконку */
  kind: "google-drive" | "mail-ru" | "pdf" | "other";
}

export interface Activity {
  title: Localized;
  description?: Localized;
  /** Имя иконки из набора в components/sections/Activities.tsx */
  icon?: "music" | "palette" | "ball" | "book" | "puzzle" | "dance";
}

export const siteConfig = {
  /** Окончательный домен сайта, например "https://nurbolashak.kz". Пока неизвестен. */
  siteUrl: null as string | null,

  name: { kk: "Нұр Болашақ", ru: "Нұр Болашақ" } satisfies Localized,
  legalName: "ТОО «Ашық Болашақ»",
  legalNameKk: "«Ашық Болашақ» ЖШС",

  hours: { open: "06:30", close: "18:30" },
  /** Рабочие дни пока не предоставлены. Пример: { kk: "Дүйсенбі–Жұма", ru: "Понедельник–пятница" } */
  workDays: null as Localized | null,

  groups: [
    {
      id: "young",
      ageFrom: 3,
      ageTo: 4,
      /** Официальное название группы — пока не предоставлено */
      officialName: null as Localized | null,
      photo: null as Photo | null,
    },
    {
      id: "older",
      ageFrom: 5,
      ageTo: 6,
      officialName: null as Localized | null,
      photo: null as Photo | null,
    },
  ],
  mealsPerDay: 5,

  contacts: {
    phoneDisplay: "+7 702 135 98 25",
    phoneHref: "tel:+77021359825",
    whatsapp: "https://wa.me/77021359825",
    instagram: "https://www.instagram.com/ranolybovirina/",
    instagramHandle: "@ranolybovirina",
  },

  /** Адрес пока неизвестен. Пример: { kk: "Алматы қ., ...", ru: "г. Алматы, ..." } */
  address: null as Localized | null,

  /**
   * Карта 2ГИС. Подключается только после получения точного адреса.
   * embedUrl — ссылка для iframe-виджета 2ГИС (Поделиться → Встроить карту),
   * link — обычная ссылка на организацию в 2ГИС.
   */
  map2gis: null as { embedUrl: string; link?: string } | null,

  /**
   * Фотографии. Положите файлы в public/images и укажите путь.
   * Пока реальных фотографий нет — сайт показывает иллюстрации-заглушки.
   */
  images: {
    hero: null as Photo | null, // например { src: "/images/main-page.jpg", ... }
    about: null as Photo | null, // например { src: "/images/about.jpg", ... }
  },

  /** Фотогалерея: добавляйте объекты Photo (папка public/images/gallery/) */
  gallery: [] as Photo[],
  /** Сколько фото показывать до кнопки «Все фотографии» */
  galleryPreviewCount: 8,

  /**
   * Документы. mainUrl — общая папка (Google Drive, Облако Mail.ru и т.п.),
   * items — отдельные файлы/ссылки. Все ссылки открываются в новой вкладке.
   */
  documents: {
    mainUrl: null as string | null,
    items: [] as DocumentLink[],
  },

  /** Дополнительные занятия/кружки. Пока пусто — секция не показывается. */
  activities: [] as Activity[],
};

export const sectionIds = ["about", "groups", "nutrition", "gallery", "documents", "contacts"] as const;
export type SectionId = (typeof sectionIds)[number];
