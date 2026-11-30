"use client";

import { m } from "framer-motion";
import { Building2, Clock3, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Heart, Star } from "@/components/ui/DecorativeShapes";
import { Mascot } from "@/components/ui/Mascot";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { MapEmbed } from "@/components/ui/MapEmbed";

interface TileProps {
  href?: string;
  external?: boolean;
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string;
  action?: string;
  bg: string;
  shape: string;
  newTabLabel: string;
}

function ContactTile({ href, external, icon, iconBg, label, value, action, bg, shape, newTabLabel }: TileProps) {
  const inner = (
    <>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${iconBg}`}>{icon}</span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[13px] font-bold text-ink-soft">{label}</span>
        <span className="block whitespace-nowrap text-[16px] font-extrabold tabular-nums text-ink sm:text-[17px]">{value}</span>
      </span>
      {action && (
        <span className="hidden shrink-0 rounded-full bg-white px-3 py-1.5 text-[13px] font-extrabold text-ink shadow-[0_2px_0_rgba(35,51,77,.1)] min-[400px]:inline-block md:hidden">
          {action}
        </span>
      )}
      {external && <span className="sr-only">({newTabLabel})</span>}
    </>
  );
  const cls = `${shape} ${bg} flex min-h-[72px] items-center gap-3 px-3.5 py-3 sm:px-4`;
  if (!href) return <div className={cls}>{inner}</div>;
  return (
    <m.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 20 }}
      className={`${cls} ring-2 ring-transparent transition-shadow hover:ring-white hover:shadow-[0_10px_24px_-14px_rgba(35,51,77,.5)]`}
    >
      {inner}
    </m.a>
  );
}

export function Contacts() {
  const { t, l } = useI18n();
  const c = siteConfig.contacts;
  const hours = `${siteConfig.hours.open}–${siteConfig.hours.close}`;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative overflow-hidden bg-white pb-14 pt-6 sm:pb-16 lg:pb-[4.5rem] lg:pt-8">
      <Cloud className="right-[8%] top-4 h-6 w-12 animate-drift lg:h-9 lg:w-[72px]" color="#DBE8FD" />
      <Heart className="left-[3%] top-16 hidden h-6 w-6 animate-float lg:block" color="#FFD43B" />

      <div className="relative mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-12">
        <div>
          <Reveal>
            <SectionTitle id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} accent="#65C9A4" />
          </Reveal>
          <Reveal delay={0.04}>
            <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft sm:text-base lg:text-[17px]">{t.contacts.text}</p>
          </Reveal>

          <Stagger className="mt-6 grid gap-3 md:grid-cols-2">
            <StaggerItem>
              <ContactTile
                href={c.phoneHref}
                icon={<Phone className="h-5 w-5 text-white" aria-hidden="true" />}
                iconBg="bg-sky-deep"
                label={t.contacts.phone}
                value={c.phoneDisplay}
                action={t.contacts.call}
                bg="bg-sky-soft"
                shape="rounded-[26px_18px_28px_20px]"
                newTabLabel={t.a11y.newTab}
              />
            </StaggerItem>
            <StaggerItem>
              <ContactTile
                href={c.whatsapp}
                external
                icon={<WhatsAppIcon className="h-6 w-6 text-white" />}
                iconBg="bg-wa"
                label={t.contacts.whatsapp}
                value={c.phoneDisplay}
                action={t.contacts.write}
                bg="bg-mint-soft"
                shape="rounded-[18px_26px_20px_28px]"
                newTabLabel={t.a11y.newTab}
              />
            </StaggerItem>
            <StaggerItem>
              <ContactTile
                href={c.instagram}
                external
                icon={<InstagramIcon className="h-6 w-6 text-white" />}
                iconBg="bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                label={t.contacts.instagram}
                value={c.instagramHandle}
                action={t.contacts.follow}
                bg="bg-tangerine-soft"
                shape="rounded-[28px_20px_26px_18px]"
                newTabLabel={t.a11y.newTab}
              />
            </StaggerItem>
            <StaggerItem>
              <ContactTile
                icon={<Clock3 className="h-5 w-5 text-ink" aria-hidden="true" />}
                iconBg="bg-sun"
                label={t.contacts.hours}
                value={siteConfig.workDays ? `${l(siteConfig.workDays)}, ${hours}` : hours}
                bg="bg-sun-soft"
                shape="rounded-[20px_28px_18px_26px]"
                newTabLabel={t.a11y.newTab}
              />
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.05}>
            <div className="mt-4 flex items-start gap-3 rounded-[22px] bg-cloud px-4 py-3">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-deep" aria-hidden="true" />
              <p className="text-[15px] leading-snug">
                <span className="block font-extrabold text-ink">{t.contacts.kindergarten}</span>
                <span className="block font-semibold text-ink-soft">{t.contacts.legal}</span>
              </p>
            </div>
          </Reveal>
        </div>

        {/* Адрес и карта */}
        <Reveal delay={0.08} className="relative flex flex-col">
          <div className="flex flex-1 flex-col overflow-hidden rounded-[34px_24px_36px_26px] bg-cloud ring-2 ring-sky/15">
            <div className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-tangerine text-ink">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="min-w-0 flex-1 self-center leading-tight">
                <span className="block text-[13px] font-bold text-ink-soft">{t.contacts.address}</span>
                <span className="block text-[15px] font-extrabold text-ink sm:text-base">
                  {siteConfig.address ? l(siteConfig.address) : t.contacts.addressPending}
                </span>
              </p>
              <Mascot variant="boy" className="-mb-3.5 -mt-1 h-[62px] w-[44px] shrink-0 sm:h-[74px] sm:w-[52px] lg:h-[84px] lg:w-[60px]" />
            </div>
            <MapEmbed />
          </div>
          <Star className="-top-2 left-1/2 h-5 w-5 animate-twinkle lg:h-7 lg:w-7" color="#FFD43B" />
        </Reveal>
      </div>
    </section>
  );
}
