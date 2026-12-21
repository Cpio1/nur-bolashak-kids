import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Activities } from "@/components/sections/Activities";
import { Contacts } from "@/components/sections/Contacts";
import { Documents } from "@/components/sections/Documents";
import { Gallery } from "@/components/sections/Gallery";
import { Groups } from "@/components/sections/Groups";
import { Hero } from "@/components/sections/Hero";
import { Nutrition } from "@/components/sections/Nutrition";
import { Parents } from "@/components/sections/Parents";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { I18nProvider } from "@/lib/i18n";

export default function Home() {
  return (
    <I18nProvider>
      <MotionProvider>
        <SkipLink />
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Groups />
          <Nutrition />
          <Activities />
          <Gallery />
          <Parents />
          <Documents />
          <Contacts />
        </main>
        <Footer />
      </MotionProvider>
    </I18nProvider>
  );
}
