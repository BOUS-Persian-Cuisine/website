import { ReservationLink } from "@/components/ReservationLink";
import Link from "@/components/LocalizedLink";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { GIFT_CARD_URL } from "@/constants/links";
import { useLanguage } from "@/context/LanguageContext";

type FooterSection = "info" | "dine" | "contact";

type FooterSectionContent = {
  id: FooterSection;
  title: string;
  content: ReactNode;
};

const heartMaskStyle: CSSProperties = {
  WebkitMaskImage: "url('/heart-left.svg')",
  WebkitMaskPosition: "center",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskSize: "contain",
  maskImage: "url('/heart-left.svg')",
  maskPosition: "center",
  maskRepeat: "no-repeat",
  maskSize: "contain",
};

const footerDividerInitialStyle = {
  "--footer-divider-progress": "0",
  "--footer-divider-line-width": "0px",
  "--footer-divider-heart-offset": "0px",
} as CSSProperties;

export function SiteFooter() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement | null>(null);
  const [openFooterSection, setOpenFooterSection] =
    useState<FooterSection | null>("info");

  const toggleFooterSection = (section: FooterSection) =>
    setOpenFooterSection((current) => (current === section ? null : section));

  useEffect(() => {
    let animationFrame: number | null = null;
    const scrollDistance = 300;

    const updateDividerProgress = () => {
      const footer = footerRef.current;

      if (!footer) {
        return;
      }

      const footerRect = footer.getBoundingClientRect();
      const heart = footer.querySelector<HTMLElement>(
        ".footer-heart-divider__heart",
      );
      const heartSize = heart?.getBoundingClientRect().width ?? 16;
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      const progress = Math.min(
        Math.max((viewportHeight - footerRect.top) / scrollDistance, 0),
        1,
      );
      const heartTravel = Math.max((footerRect.width - heartSize * 2) / 2, 0);
      const lineWidth = Math.max(footerRect.width - heartSize, 0) * progress;

      footer.style.setProperty(
        "--footer-divider-progress",
        progress.toFixed(4),
      );
      footer.style.setProperty(
        "--footer-divider-line-width",
        `${lineWidth.toFixed(2)}px`,
      );
      footer.style.setProperty(
        "--footer-divider-heart-offset",
        `${(heartTravel * progress).toFixed(2)}px`,
      );
    };

    const scheduleDividerUpdate = () => {
      if (animationFrame !== null) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateDividerProgress();
      });
    };

    scheduleDividerUpdate();
    window.addEventListener("scroll", scheduleDividerUpdate, { passive: true });
    window.addEventListener("resize", scheduleDividerUpdate);

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("scroll", scheduleDividerUpdate);
      window.removeEventListener("resize", scheduleDividerUpdate);
    };
  }, []);

  const footerSections: FooterSectionContent[] = [
    {
      id: "info",
      title: t.footer.sections.info,
      content: (
        <>
          <address className="not-italic">
            <a
              href={`tel:${t.contact.phone.replace(/\s/g, "")}`}
              className="underline-offset-4 hover:underline"
            >
              {t.contact.phone}
            </a>
            <br />
            {t.footer.addressLines.map((line, index) => (
              <span key={line}>
                {line}
                {index < t.footer.addressLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </address>
          <div className="mt-5">
            <h3 className="text-base font-semibold">{t.footer.openingHours.title}</h3>
            {t.footer.openingHours.services.map(({ name, periods }) => (
              <div key={name} className="mt-2 text-sm leading-6">
                <h4 className="font-semibold">{name}</h4>
                <dl>
                  {periods.map(({ days, time }) => (
                    <div key={days} className="flex flex-wrap gap-x-3">
                      <dt className="min-w-16">{days}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "dine",
      title: t.footer.sections.dine,
      content: (
        <nav className="flex flex-col gap-3">
          <Link
            trackingLocation="footer" href="/lunch-menu"
            className="underline-offset-4 hover:underline"
          >
            {t.footer.links.lunchMenu}
          </Link>
          <Link trackingLocation="footer" href="/menu" className="underline-offset-4 hover:underline">
            {t.footer.links.menu}
          </Link>
          <Link
            trackingLocation="footer" href="/drinks-menu"
            className="underline-offset-4 hover:underline"
          >
            {t.footer.links.drinksMenu}
          </Link>
          <Link trackingLocation="footer" href="/wine" className="underline-offset-4 hover:underline">
            {t.footer.links.wine}
          </Link>
          <Link
            trackingLocation="footer" href="/group-menu"
            className="underline-offset-4 hover:underline"
          >
            {t.footer.links.groupMenu}
          </Link>
          <ReservationLink
            className="underline-offset-4 hover:underline"
          >
            {t.footer.reserveTable}
          </ReservationLink>
          <a
            href={GIFT_CARD_URL}
            className="underline-offset-4 hover:underline"
          >
            {t.common.giftCards}
          </a>
        </nav>
      ),
    },
    {
      id: "contact",
      title: t.footer.sections.contact,
      content: (
        <nav
          aria-label={t.footer.contactLinksLabel}
          className="flex flex-col gap-3"
        >
          <Link trackingLocation="footer" href="/about" className="underline-offset-4 hover:underline">
            {t.footer.links.about}
          </Link>
          <Link trackingLocation="footer" href="/contact" className="underline-offset-4 hover:underline">
            {t.footer.links.contact}
          </Link>
          <a
            href="mailto:info@bous.ca"
            className="underline-offset-4 hover:underline"
          >
            {t.footer.links.email}
          </a>
          <a
            href="https://instagram.com/bousmontreal"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline"
          >
            {t.footer.links.instagram}
          </a>
        </nav>
      ),
    },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative bg-bous-burgundy text-bous-cream"
      style={footerDividerInitialStyle}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 -translate-y-1/2"
        aria-hidden
      >
        <div className="footer-heart-divider relative h-7 w-full sm:h-8">
          <span className="footer-heart-divider__line absolute top-1/2 h-0.5 bg-bous-red" />
          <span
            className="footer-heart-divider__heart footer-heart-divider__heart--left absolute bg-bous-red"
            style={heartMaskStyle}
          />
          <span
            className="footer-heart-divider__heart footer-heart-divider__heart--right absolute bg-bous-red"
            style={heartMaskStyle}
          />
        </div>
      </div>

      <div className="mx-auto hidden w-full max-w-7xl grid-cols-[1.25fr_0.9fr_1fr] gap-12 px-8 py-20 md:grid lg:px-10">
        {footerSections.map((section) => (
          <div key={section.id}>
            <h2 className="mb-8 text-[0.74rem] uppercase tracking-[0.32em] text-bous-rose">
              {section.title}
            </h2>
            <div className="text-base leading-8 tracking-[0.05em] text-bous-cream/88">
              {section.content}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col px-6 py-12 md:hidden">
        {footerSections.map((section) => {
          const isOpen = openFooterSection === section.id;

          return (
            <div key={section.id} className="border-b border-bous-cream/22">
              <button
                type="button"
                className="flex w-full items-center justify-between py-5 text-left text-[0.74rem] uppercase tracking-[0.32em] text-bous-rose"
                aria-expanded={isOpen}
                onClick={() => toggleFooterSection(section.id)}
              >
                <span>{section.title}</span>
                <span className="text-lg text-bous-cream" aria-hidden>
                  {isOpen ? "-" : "+"}
                </span>
              </button>
              {isOpen ? (
                <div className="pb-7 text-sm leading-7 tracking-[0.05em] text-bous-cream/88">
                  {section.content}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </footer>
  );
}
