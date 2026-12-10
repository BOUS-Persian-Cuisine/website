import type { Language } from "@/context/LanguageContext";

export type ButtonLocation = "navigation" | "mobile_navigation" | "homepage" | "menu_tabs"
  | "related_menus" | "footer" | "group_menu" | "event_intro" | "event_details";

const linkEvents: Record<string, string> = {
  "/menu": "dinner_menu_click",
  "/lunch-menu": "lunch_menu_click",
  "/drinks-menu": "drinks_menu_click",
  "/wine": "wine_menu_click",
  "/group-menu": "group_menu_click",
  "/group-event": "group_event_click",
  "/group-event/#request": "group_planner_click",
  "/about": "about_click",
  "/contact": "contact_click",
  "/press": "press_click",
};

type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params: Record<string, string>) => void;
  dataLayer?: object[];
};

export function trackSiteEvent(name: string, language: Language, location?: ButtonLocation) {
  if (!["bous.ca", "www.bous.ca"].includes(window.location.hostname)) return;
  const target: AnalyticsWindow = window;
  const params = {
    send_to: "G-D4MCD39ZVM",
    page_language: language,
    ...(location ? { button_location: location } : {}),
  };
  try {
    target.gtag?.("event", name, params);
  } catch {
    // Analytics must never interrupt navigation or form submission.
  }
}

export function trackSiteLink(href: string, language: Language, location: ButtonLocation) {
  const event = linkEvents[href.replace(/\/$/, "")];
  if (!event) return;
  const genericMenu = event === "dinner_menu_click" &&
    (location === "homepage" || location === "navigation" || location === "mobile_navigation");
  trackSiteEvent(genericMenu ? "menu_click" : event, language, location);
}

export function trackBooking(event: "reservation_click" | "group_request_submitted", language: Language) {
  if (!["bous.ca", "www.bous.ca"].includes(window.location.hostname)) return;
  const target: AnalyticsWindow = window;
  if (event === "group_request_submitted") trackSiteEvent(event, language);
  try {
    (target.dataLayer ??= []).push({ event, page_language: language, page_path: window.location.pathname });
  } catch {
    // Booking must still work when a visitor disables analytics.
  }
}
