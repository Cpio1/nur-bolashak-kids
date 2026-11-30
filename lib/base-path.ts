/**
 * Префикс пути сайта.
 * - GitHub Pages (https://cpio1.github.io/nur-bolashak-kids/) → "/nur-bolashak-kids"
 * - собственный домен или локальная разработка → ""
 * Значение передаётся при сборке через NEXT_PUBLIC_BASE_PATH (см. .github/workflows/deploy.yml).
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/** Добавляет basePath к пути из папки public: asset("/images/a.webp") */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:") || !path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
