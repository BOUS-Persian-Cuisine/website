import Link from "@/components/LocalizedLink";
import { ReservationLink } from "@/components/ReservationLink";
import { SiteLayout } from "@/components/SiteLayout";
import { GIFT_CARD_URL } from "@/constants/links";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/styles/yalda-home.module.css";

const yaldaBookingUrl =
  "https://www.opentable.ca/booking/experiences-availability?rid=1478878&restref=1478878&experienceId=866492&utm_source=external&utm_medium=referral&utm_campaign=shared";

const invitation = {
  en: {
    date: "Monday, December 21 · Montréal",
    title: "Yalda Night at BOUS",
    description: "Book your table for a seven-course Persian dinner on the longest night of the year. After dinner, join us around the korsi for black tea and a poem by Hafez.",
    event: "Book Yalda Night",
    regular: "Regular reservations",
  },
  fr: {
    date: "Lundi 21 décembre · Montréal",
    title: "La nuit de Yalda chez BOUS",
    description: "Réservez votre table pour un souper persan en sept services lors de la plus longue nuit de l’année. Après le repas, retrouvons-nous autour du korsi pour un thé noir et un poème de Hafez.",
    event: "Réserver pour Yalda",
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
              <p className="mb-3 text-sm uppercase tracking-[0.17em] text-[#fff4e6]">{copy.date}</p>
              <h1 className="max-w-[20ch] text-balance text-4xl font-light leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className={`mb-6 mt-4 text-base leading-relaxed text-[#fff4e6] sm:text-lg ${styles.description}`}>{copy.description}</p>
              <div className={styles.actions}>
                <a className={styles.event} href={yaldaBookingUrl}>{copy.event}</a>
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
