"use client";

import { AnimatePresence, m } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { sectionIds, siteConfig, type SectionId } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Star } from "@/components/ui/DecorativeShapes";

const dotColors = ["#4386EF", "#FFD43B", "#65C9A4", "#FF9254", "#4386EF", "#FFD43B", "#65C9A4"];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: SectionId) => (e: React.MouseEvent) => void;
  active: string | null;
}

export function MobileMenu({ open, onClose, onNavigate, active }: MobileMenuProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // фокус на первый пункт меню
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden"
            style={{ top: "var(--header-h)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <m.div
            key="panel"
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.header.menuTitle}
            className="fixed inset-x-0 z-50 origin-top overflow-y-auto overscroll-contain rounded-b-[32px] bg-white px-4 pb-5 pt-3 shadow-[0_24px_40px_-20px_rgba(35,51,77,.45)] lg:hidden"
            style={{ top: "var(--header-h)", maxHeight: "calc(100dvh - var(--header-h))" }}
            initial={{ opacity: 0, y: -16, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -12, scaleY: 0.97, transition: { duration: 0.16 } }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <Star className="right-6 top-4 h-5 w-5 animate-twinkle" />
            <nav aria-label={t.a11y.mainNav}>
              <m.ul
                className="grid grid-cols-1 gap-1.5 min-[400px]:grid-cols-2"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } } }}
              >
                {sectionIds.map((id, i) => {
                  const isActive = active === id;
                  return (
                    <m.li
                      key={id}
                      variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={onNavigate(id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 text-base font-bold transition-colors active:scale-[0.98] ${
                          isActive ? "bg-sky-soft text-sky-deep" : "bg-cloud text-ink hover:bg-sky-soft"
                        }`}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: dotColors[i] }} aria-hidden="true" />
                        {t.nav[id]}
                      </a>
                    </m.li>
                  );
                })}
              </m.ul>
            </nav>
            <m.div
              className="mt-3 grid grid-cols-2 gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.25 }}
            >
              <a
                href={siteConfig.contacts.phoneHref}
                className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-sky-deep px-3 text-[15px] font-extrabold text-white shadow-[0_4px_0_#1B4FAE] active:translate-y-0.5"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {t.contacts.call}
              </a>
              <a
                href={siteConfig.contacts.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp (${t.a11y.newTab})`}
                className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-wa px-3 text-[15px] font-extrabold text-white shadow-[0_4px_0_#16854A] active:translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
            </m.div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
