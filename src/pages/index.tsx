import Link from "@/components/LocalizedLink";
import { ReservationLink } from "@/components/ReservationLink";
import { SiteLayout } from "@/components/SiteLayout";
import { trackSiteEvent } from "@/constants/analytics";
import { GIFT_CARD_URL } from "@/constants/links";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/styles/home.module.css";

const newYearBookingUrl =
  "https://www.opentable.ca/booking/experiences-availability?rid=1478878&restref=1478878&experienceId=865685&utm_source=external&utm_medium=referral&utm_campaign=shared";

const invitation = {
  en: {
    location: "Golden Square Mile · Montréal",
    title: "A Persian table in downtown Montréal",
    description: "A refined setting for an authentic Persian food, From kababs grilled over charcoal to rice fragrant with saffron, discover the warmth of a Persian food in Montréal’s Golden Square Mile.",
    event: "New Year’s Eve reservation",
    regular: "Regular reservations",
  },
  fr: {
    location: "Mille carré doré · Montréal",
    title: "Une table persane au centre-ville de Montréal",
    description: "Un cadre raffiné pour une cuisine persane authentique. Des kababs grillés sur la braise au riz parfumé au safran, découvrez la chaleur de la cuisine persane au cœur du Mille carré doré de Montréal.",
    event: "Réserver pour le réveillon du Nouvel An",
    regular: "Réservation habituelle",
  },
};

export default function Home() {
  const { language, t } = useLanguage();
  const copy = invitation[language];

  return (
    <SiteLayout>
      <main className="overflow-hidden bg-bous-cream">
        <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden bg-bous-night text-bous-white lg:min-h-[calc(100vh-5rem)]">
          <div className={`absolute inset-0 ${styles.photo}`} aria-hidden />
          <div className={`absolute inset-0 ${styles.shade}`} aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bous-night via-bous-night/55 to-transparent opacity-20" aria-hidden />
          <div className={`relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl items-end px-6 py-14 sm:px-8 md:py-20 lg:min-h-[calc(100vh-5rem)] lg:px-10 ${styles.layout}`}>
            <div className="max-w-3xl">
              <p className="mb-3 text-sm uppercase tracking-[0.17em] text-[#fff4e6]">{copy.location}</p>
              <h1 className="max-w-[20ch] text-balance text-4xl font-light leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className={`mb-6 mt-4 text-base leading-relaxed text-[#fff4e6] sm:text-lg ${styles.description}`}>{copy.description}</p>
              <div className={styles.actions}>
                <a
                  className={styles.event}
                  href={newYearBookingUrl}
                  onClick={() => trackSiteEvent("new_year_reservation_click", language, "homepage")}
                >
                  {copy.event}
                </a>
                <ReservationLink className={styles.regular}>{copy.regular}</ReservationLink>
              </div>
              <div className={styles.secondary}>
                <Link trackingLocation="homepage" href="/menu">{t.header.nav.menu}</Link>
                <a href={GIFT_CARD_URL}>{t.common.giftCards}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
