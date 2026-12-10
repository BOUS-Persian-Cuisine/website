import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { localizedHref } from "@/constants/siteRoutes";

import { trackSiteLink, type ButtonLocation } from "@/constants/analytics";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  language?: Language;
  trackingLocation?: ButtonLocation;
};

export default function LocalizedLink({ href, language, trackingLocation, onClick, ...props }: Props) {
  const current = useLanguage();
  return (
    <Link {...props} href={localizedHref(href, language ?? current.language)} onClick={(event) => {
      if (trackingLocation) trackSiteLink(href, current.language, trackingLocation);
      onClick?.(event);
    }} />
  );
}
