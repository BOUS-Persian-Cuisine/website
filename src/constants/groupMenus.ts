import { dinnerCourses } from "./dinnerMenu";

const dinnerPlatePrices = new Map(
  dinnerCourses.flatMap(course => course.dishes.flatMap(dish =>
    typeof dish.price === "number" ? [[dish.name.en, dish.price] as const] : [],
  )),
);

function platePrice(dinnerName: string) {
  const price = dinnerPlatePrices.get(dinnerName);
  if (price === undefined) throw new Error(`Missing dinner plate price for ${dinnerName}`);
  return price;
}

export const tiers = [
  { name: "Sofreh", price: 80, en: "Ground beef, saffron chicken and duck confit.", fr: "Bœuf haché, poulet au safran et canard confit." },
  { name: "Mehmani", price: 95, en: "Beef tenderloin, saffron chicken, duck confit and braised lamb.", fr: "Filet de bœuf, poulet au safran, canard confit et agneau braisé." },
  { name: "Bazm", price: 125, en: "Beef tenderloin, chicken, duck and lamb, with whole branzino, king shrimp and a welcome sharbat.", fr: "Filet de bœuf, poulet, canard et agneau, avec branzino entier, crevettes géantes et sharbat de bienvenue." },
];

// The first tier that includes a dish. A null tier is available only à la carte.
type Dish = { en: string; fr?: string; description: { en: string; fr: string }; price: number; tier: number | null; unit?: [string, string]; dinnerName?: string };
type Course = { en: string; fr: string; dishes: Dish[] };
export const courses: Course[] = [
  { en: "Bread & appetisers", fr: "Pain et entrées", dishes: [
    { en: "Sangak", description: { en: "Persian Flatbread", fr: "Pain plat" }, price: platePrice("Sangak Bread"), tier: 0 },
    { en: "Maast-o-Khiar", description: { en: "Cucumber Yogurt", fr: "Yogourt, concombre" }, price: platePrice("Maast-o-Khiar"), tier: 0 },
    { en: "Kashk-o-Bademjoon", description: { en: "Smoked Eggplant", fr: "Aubergine fumée" }, price: platePrice("Kashk-o-Bademjoon"), tier: 0 },
    { en: "Zeyton Parvardeh", description: { en: "Green olives, walnuts and pomegranate", fr: "Olives vertes, noix de Grenoble et grenade" }, price: platePrice("Zeyton Parvardeh"), tier: 1 },
    { en: "Golden Square Mile Tahchin", fr: "Tahchin du Mille carré doré", description: { en: "Crispy Rice", fr: "Riz croustillant" }, price: platePrice("Golden Square Mile Tahchin"), tier: 1 },
    { en: "Ghalieh Meygoo", description: { en: "Argentinian king shrimp, cilantro and tamarind", fr: "Grosses crevettes d’Argentine, coriandre et tamarin" }, price: 10, tier: 2, unit: ["per shrimp", "la crevette"] },
    { en: "Spicy Saffron Chicken Wings", fr: "Ailes de poulet épicées au safran", description: { en: "Chicken Wingettes", fr: "Ailerons épicés" }, price: platePrice("Spicy Saffron Chicken Wings"), tier: null },
    { en: "Caviar Tahdig Bite", dinnerName: "CAVIAR on Tahdig Bites", fr: "Bouchée de tahdig au caviar", description: { en: "Baerii Caviar", fr: "Caviar Baerii" }, price: 15, tier: null, unit: ["per bite", "la bouchée"] },
  ] },
  { en: "Main dishes", fr: "Plats principaux", dishes: [
    { en: "Koobideh Kabab", description: { en: "Ground Beef", fr: "Bœuf haché" }, price: platePrice("Koobideh Kabab"), tier: 0 },
    { en: "Joojeh Kabab", description: { en: "Saffron Chicken", fr: "Poulet safrané" }, price: platePrice("Joojeh Kabab"), tier: 0 },
    { en: "Duck Fesenjoon", fr: "Fesenjoon au canard", description: { en: "Duck Confit", fr: "Canard confit" }, price: platePrice("Duck Fesenjoon"), tier: 0 },
    { en: "Barg Kabab", description: { en: "Beef Tenderloin", fr: "Filet bovin" }, price: platePrice("Barg Kabab"), tier: 1 },
    { en: "Kamouraska Lamb Ghormeh Sabzi", fr: "Ghormeh Sabzi à l’agneau de Kamouraska", description: { en: "Lamb Shank", fr: "Jarret d’agneau" }, price: platePrice("Kamouraska Lamb Ghormeh Sabzi"), tier: 1 },
    { en: "Whole Branzino", fr: "Branzino entier", description: { en: "Charcoal-grilled branzino", fr: "Branzino grillé au charbon" }, price: platePrice("Branzino"), tier: 2 },
    { en: "Shishlik", description: { en: "Lamb Chops", fr: "Côtelettes d’agneau" }, price: platePrice("Shishlik"), tier: null },
    { en: "Morasa Polo with Lamb Neck", fr: "Morasa polo au collier d’agneau", description: { en: "Braised Lamb", fr: "Agneau braisé" }, price: platePrice("Morasa Polo with Lamb Neck"), tier: null },
  ] },
  { en: "Accompaniments", fr: "Accompagnements", dishes: [
    { en: "Saffron Rice", fr: "Riz safrané", description: { en: "Iranian Rice", fr: "Riz iranien" }, price: platePrice("Saffron Rice"), tier: 0 },
    { en: "Salad Shirazi", fr: "Salade Shirazi", description: { en: "Cucumber, Tomato", fr: "Concombre, tomate" }, price: platePrice("Salad Shirazi"), tier: 0 },
    { en: "Maast-o-Moosir", description: { en: "Shallot Yogurt", fr: "Yogourt, échalotes" }, price: platePrice("Maast-o-Moosir"), tier: 0 },
    { en: "Sir Torshi", description: { en: "Pickled Garlic", fr: "Ail mariné" }, price: platePrice("Sir Torshi"), tier: 2 },
    { en: "Borani Bademjoon", description: { en: "Eggplant Yogurt", fr: "Yogourt, aubergine" }, price: 14, tier: null },
  ] },
];

export const pairings = [
  { en: "Wine Pairing", fr: "Accord de vins", glasses: 3, price: 65 },
  { en: "Ancient Persia Wine Pairing", fr: "Accord de vins de la Perse antique", glasses: 3, price: 95 },
  { en: "Cocktail Pairing", fr: "Accord de cocktails", glasses: 2, price: 45 },
  { en: "Sharbat Pairing", fr: "Accord de sharbats", glasses: 3, price: 42 },
  { en: "BOUS Curated", fr: "Sélection BOUS", glasses: null, price: 85 },
];
