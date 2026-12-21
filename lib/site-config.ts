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
  /** Окончательный домен сайта (sitemap, robots, canonical, Open Graph). */
  siteUrl: "https://nur-bolashak-bk.edu.kz" as string | null,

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
      photo: { src: "/images/gallery/image1.jpeg", width: 1200, height: 1600, alt: { kk: "Ойыншықтары мен орындықтары бар жарық топ бөлмесі", ru: "Светлая групповая комната с игрушками и стульчиками" }, position: "50% 58%" } as Photo | null,
    },
    {
      id: "older",
      ageFrom: 4,
      ageTo: 5,
      officialName: null as Localized | null,
      photo: { src: "/images/gallery/image5.jpeg", width: 1200, height: 1600, alt: { kk: "Партасы бар оқу сыныбы", ru: "Учебный класс с партами" }, position: "50% 52%" } as Photo | null,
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

  /** Фотографии (папка public/images/gallery/). Пути — от папки public, basePath добавляется автоматически. */
  images: {
    hero: { src: "/images/gallery/main-page.jpeg", width: 1080, height: 780, alt: { kk: "«Нұр Болашақ» балабақшасының тәрбиеленушілері мен тәрбиешілері ғимарат алдында", ru: "Воспитанники и воспитатели детского сада «Нұр Болашақ» у здания" }, position: "50% 55%" } as Photo | null,
    about: { src: "/images/gallery/main-page2.jpeg", width: 1599, height: 1348, alt: { kk: "Балабақша тәрбиеленушілері шарлармен безендірілген залда", ru: "Воспитанники детского сада в зале, украшенном воздушными шарами" }, position: "50% 60%" } as Photo | null,
  },

  /** Фотогалерея. Порядок важен: первые фото попадают в компактное превью. */
  gallery: [
    { src: "/images/gallery/main-page2.jpeg", width: 1599, height: 1348, alt: { kk: "Балабақша тәрбиеленушілері шарлармен безендірілген залда", ru: "Воспитанники детского сада в зале, украшенном воздушными шарами" } },
    { src: "/images/gallery/image9.jpeg", width: 1600, height: 1200, alt: { kk: "Балалар мерекелік дастарқан басында", ru: "Дети за праздничным столом" } },
    { src: "/images/gallery/image17.jpeg", width: 1211, height: 1600, alt: { kk: "Аяз ата мен Ақшақар балалармен бірге жаңа жыл мерекесінде", ru: "Дед Мороз и Снегурочка с детьми на новогоднем празднике" }, position: "50% 40%" },
    { src: "/images/gallery/image8.jpeg", width: 1080, height: 1106, alt: { kk: "Мерекелік киімдегі балалар", ru: "Дети в нарядной одежде" } },
    { src: "/images/gallery/image1.jpeg", width: 1200, height: 1600, alt: { kk: "Ойыншықтары мен орындықтары бар жарық топ бөлмесі", ru: "Светлая групповая комната с игрушками и стульчиками" } },
    { src: "/images/gallery/image6.jpeg", width: 1304, height: 1257, alt: { kk: "Тәрбиешілер балалармен күзгі мерекеде", ru: "Воспитатели с детьми на осеннем празднике" } },
    { src: "/images/gallery/image19.jpeg", width: 3024, height: 4032, alt: { kk: "Мерекелік костюмдегі қыздар", ru: "Девочки в праздничных костюмах" }, position: "50% 35%" },
    { src: "/images/gallery/image14.jpeg", width: 1280, height: 960, alt: { kk: "Балабақша ауласындағы балалар тобы", ru: "Группа детей во дворе детского сада" }, position: "50% 60%" },
    { src: "/images/gallery/image13.jpeg", width: 1280, height: 960, alt: { kk: "Тәрбиеші балалармен сынып бөлмесінде", ru: "Воспитатель с детьми в учебном классе" } },
    { src: "/images/gallery/image5.jpeg", width: 1200, height: 1600, alt: { kk: "Партасы бар оқу сыныбы", ru: "Учебный класс с партами" } },
    { src: "/images/gallery/image15.jpeg", width: 1200, height: 1600, alt: { kk: "Тәрбиешілер балалармен Білім күнінде", ru: "Воспитатели с детьми в День знаний" }, position: "50% 40%" },
    { src: "/images/gallery/image7.jpeg", width: 994, height: 1600, alt: { kk: "Мерекедегі балалар", ru: "Дети на празднике" }, position: "50% 40%" },
    { src: "/images/gallery/image10.jpeg", width: 1599, height: 1200, alt: { kk: "Жаңа жылдық ертегі кейіпкерлері балалармен", ru: "Новогодние сказочные персонажи с детьми" } },
    { src: "/images/gallery/image18.jpeg", width: 1222, height: 1600, alt: { kk: "Ақшақар ханшайым шырша жанында қызбен", ru: "Снежная королева с девочкой у ёлки" }, position: "50% 35%" },
    { src: "/images/gallery/image2.jpeg", width: 1200, height: 1600, alt: { kk: "Балабақшадағы асхана бөлмесі", ru: "Столовая комната в детском саду" } },
    { src: "/images/gallery/image12.jpeg", width: 1600, height: 1107, alt: { kk: "Тәрбиеші балалармен Білім күнінде", ru: "Воспитатель с детьми в День знаний" } },
    { src: "/images/gallery/image11.jpeg", width: 1600, height: 1107, alt: { kk: "Жаңа жылдық мерекенің кейіпкерлері", ru: "Персонажи новогоднего праздника" } },
    { src: "/images/gallery/image20.jpeg", width: 1600, height: 1108, alt: { kk: "Мерекедегі тәрбиешілер мен кейіпкерлер", ru: "Воспитатели и персонажи на празднике" } },
    { src: "/images/gallery/image3.jpeg", width: 1200, height: 1600, alt: { kk: "Ұйықтайтын бөлме", ru: "Спальная комната" } },
    { src: "/images/gallery/image4.jpeg", width: 1200, height: 1600, alt: { kk: "Екі қабатты төсектері бар ұйықтайтын бөлме", ru: "Спальня с двухъярусными кроватками" } },
    { src: "/images/gallery/image16.jpeg", width: 1391, height: 955, alt: { kk: "Балалар мен тәрбиеші Білім күнінде", ru: "Дети и воспитатель в День знаний" } },
  ] as Photo[],
  /** Сколько фото показывать до кнопки «Все фотографии» (на телефоне — на одно меньше) */
  galleryPreviewCount: 8,

  /**
   * Документы. mainUrl — общая папка (Google Drive, Облако Mail.ru и т.п.),
   * items — отдельные файлы/ссылки. Все ссылки открываются в новой вкладке.
   */
  documents: {
    mainUrl: "https://drive.google.com/drive/folders/1_Rka4wQww2wflI4pn_gm0KxkDkTh7oaq?usp=sharing" as string | null,
    items: [] as DocumentLink[],
  },

  /** Дополнительные занятия/кружки. Пока пусто — секция не показывается. */
  activities: [] as Activity[],
};

export const sectionIds = ["about", "groups", "nutrition", "gallery", "parents", "documents", "contacts"] as const;
export type SectionId = (typeof sectionIds)[number];
