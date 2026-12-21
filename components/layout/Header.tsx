"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { sectionIds, siteConfig, type SectionId } from "@/lib/site-config";
import { scrollToSection, useActiveSection } from "@/lib/use-active-section";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function Header() {
  const { t } = useI18n();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: SectionId | "top") => (e: React.MouseEvent) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      // ждём, пока меню снимет блокировку прокрутки body, затем скроллим
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
    } else {
      scrollToSection(id);
    }
  };

  return (
    <>
      <header
        data-site-header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-white/95 shadow-[0_6px_24px_-12px_rgba(35,51,77,.25)] backdrop-blur-md" : "bg-white/80 backdrop-blur-sm"
        }`}
        style={{ height: "var(--header-h)" }}
      >
        <div className="mx-auto flex h-full max-w-[1240px] items-center gap-2 px-3 min-[380px]:px-4 lg:gap-4 lg:px-6">
          <Logo href="#top" onClick={go("top")} label={t.a11y.home} />

          <nav aria-label={t.a11y.mainNav} className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {sectionIds.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={go(id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative isolate inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-[14px] font-bold transition-colors xl:px-3 xl:text-[15px] ${
                        isActive ? "text-sky-deep" : "text-ink hover:text-sky-deep"
                      }`}
                    >
                      {isActive && (
                        <m.span
                          layoutId="nav-active"
                          className="absolute inset-x-1 inset-y-1.5 -z-10 rounded-full bg-sky-soft"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      {t.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2 lg:gap-3">
            <LanguageSwitcher id="lang-header" />
            <m.a
              href={siteConfig.contacts.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 2, scale: 0.97 }}
              className="hidden min-h-11 items-center gap-2 rounded-full bg-wa px-3 text-[15px] font-extrabold text-white shadow-[0_4px_0_#16854A] transition-colors hover:bg-[#22bd63] lg:inline-flex xl:px-4"
              aria-label={`${t.header.contact} — WhatsApp (${t.a11y.newTab})`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="hidden xl:inline">{t.header.contact}</span>
            </m.a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sun text-ink shadow-[0_4px_0_#E8B400] transition-transform active:translate-y-0.5 lg:hidden"
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <m.span
                  className="absolute left-0 top-0 h-[3px] w-5 rounded-full bg-ink"
                  animate={open ? { y: 6.5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                />
                <m.span
                  className="absolute left-0 top-[6.5px] h-[3px] w-3.5 rounded-full bg-ink"
                  animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                />
                <m.span
                  className="absolute left-0 top-[13px] h-[3px] w-5 rounded-full bg-ink"
                  animate={open ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        open={open}
        onClose={() => {
          setOpen(false);
          burgerRef.current?.focus();
        }}
        onNavigate={(id) => go(id)}
        active={active}
      />
    </>
  );
}
