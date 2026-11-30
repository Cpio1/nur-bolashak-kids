# «Нұр Болашақ» — сайт детского сада

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide. Статический экспорт, без сервера.

## Команды
```bash
npm install
npm run dev        # разработка: http://localhost:3000
npm run build      # готовый сайт в папке out/
npm run images     # JPG/PNG из public/images → WebP + размеры для конфига
```
Папку `out/` целиком загрузите в корень любого статического хостинга (включая казахстанские, через FTP/панель).

## Где что редактировать
- **`lib/site-config.ts`** — все факты, контакты, фото, документы, кружки, карта 2ГИС, домен.
- **`lib/translations.ts`** — все тексты KZ / RU.

### Добавить фото
1. Положите файлы в `public/images/` (`main-page.jpg`, `about.jpg`, `groups/`, `gallery/`).
2. `npm run images` — создаст `.webp` и выведет размеры.
3. Пропишите в `site-config.ts`, например:
```ts
hero: { src: "/images/main-page.webp", width: 1600, height: 1200, position: "50% 40%",
        alt: { kk: "«Нұр Болашақ» балабақшасы", ru: "Детский сад «Нұр Болашақ»" } },
gallery: [{ src: "/images/gallery/01.webp", width: 1200, height: 800, alt: { kk: "...", ru: "..." } }],
```
Пока фото нет, показываются рисованные иллюстрации-заглушки.

### Пока не заполнено (сайт аккуратно скрывает/заменяет)
| Что | Поле в `site-config.ts` |
|---|---|
| Адрес | `address` |
| Карта 2ГИС | `map2gis: { embedUrl, link }` |
| Рабочие дни | `workDays` |
| Названия групп | `groups[].officialName` |
| Документы | `documents.mainUrl` / `documents.items` |
| Кружки (секция появится сама) | `activities` |
| Домен (sitemap, canonical, OG-картинка) | `siteUrl` |
