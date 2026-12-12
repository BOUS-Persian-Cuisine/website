type Localized = { en: string; fr: string };
const text = (en: string, fr = en): Localized => ({ en, fr });

type PriceOption = { name: Localized; price: number };
export type DinnerMenuItem = {
  name: Localized;
  price: number | "market" | PriceOption[];
  description?: Localized;
  seasonal?: boolean;
  veganOption?: boolean;
};
export type DinnerDish = DinnerMenuItem & { shortDescription: Localized };
type DinnerCourse = {
  id: string;
  title: Localized;
  note?: Localized;
  dishes: DinnerDish[];
};

export const dinnerCourses: DinnerCourse[] = [
  {
    id: "appetizers",
    title: text("TO BEGIN", "Entrées"),
    dishes: [
      {
        name: text("Sangak Bread", "Pain sangak"),
        price: 6,
        shortDescription: text("Persian flatbread", "Pain persan"),
        description: text(
          "Traditional Persian sourdough flatbread",
          "Pain plat persan traditionnel au levain",
        ),
      },
      {
        name: text("Maast-o-Khiar"),
        price: 18,
        shortDescription: text("Cucumber yogurt", "Yogourt, Concombre"),
        description: text("House-Made Yogurt, Cucumber, Kashan Rose Petal, Walnut, Herbs", "Yogourt maison, Concombre, Pétales de rose de Kashan, Noix de Grenoble, Fines herbes"),
      },
      {
        name: text("Zeyton Parvardeh"),
        price: 20,
        shortDescription: text("Marinated olives", "Olives marinées"),
        description: text("Northern Iranian-style green olives marinated with walnuts, pomegranate, olive oil, garlic and tarragon", "Olives vertes marinées à la façon du nord de l’Iran, Noix de Grenoble, Grenade, Huile d’olive, Ail, Estragon"),
      },
      {
        name: text("Spicy Saffron Chicken Wings", "Ailes de poulet épicées au safran"),
        price: 18,
        shortDescription: text("Saffron wings", "Ailes safranées"),
        description: text("Chicken wingette, Saffron, Aleppo pepper", "Ailerons de poulet, Safran, Piment d’Alep"),
      },
      {
        name: text("Golden Square Mile Tahchin", "Tahchin du Mille carré doré"),
        price: 22,
        shortDescription: text("Crispy rice", "Riz croustillant"),
        description: text("Crispy saffron rice, Spring herbs, Barberries, Pistachio", "Riz croustillant au safran, Herbes printanières, Baies d’épine-vinette, Pistaches"),
      },
      {
        name: text("Kashk-o-Bademjoon"),
        price: 28,
        shortDescription: text("Smoked eggplant", "Aubergine fumée"),
        description: text("Smoked eggplant, Kashk, Crispy onion, Mint, Fried garlic", "Aubergine fumée, Kashk, Oignon croustillant, Menthe, Ail frit"),
      },
      {
        name: text("Ghalieh Meygoo"),
        price: 32,
        shortDescription: text("King shrimp", "Crevettes géantes"),
        description: text("Argentinian king shrimp served in a southern Iranian sauce of cilantro, garlic, tamarind and hot chili", "Grosses crevettes d’Argentine sur une sauce du sud de l’Iran mijotée à la coriandre, à l’ail, au tamarin et au piment fort"),
        seasonal: true,
      },
    ],
  },
  {
    id: "caviar",
    title: text("PERSIAN CAVIAR", "Caviar de Perse"),
    dishes: [
      {
        name: text("CAVIAR on Tahdig Bites", "Bouchées de tahdig au caviar"),
        price: 48,
        shortDescription: text("Baerii caviar", "Caviar Baerii"),
        description: text("Persian Baerii Caviar, Three bites of rice and bread tahdig, House-made yogurt", "Caviar baerii de Perse, Trois bouchées de tahdig de riz et de pain, Yogourt maison"),
      },
      {
        name: text("CAVIAR on Saffron Tahchin", "Tahchin au safran et au caviar"),
        price: 75,
        shortDescription: text("Ossetra caviar", "Caviar Ossetra"),
        description: text("Persian Ossetra Caviar, Pistachio, Barberry", "Caviar osciètre de Perse, Pistaches, Baies d’épine-vinette"),
      },
      {
        name: text("Caviar Service", "Service de caviar"),
        price: "market",
        shortDescription: text("Daily caviar selection", "Sélection de caviar du jour"),
        description: text("Ask your server about today’s caviar selection.", "Notre équipe vous présentera la sélection du jour."),
      },
    ],
  },
  {
    id: "grill",
    title: text("FROM THE CHARCOAL GRILL", "Grillades au charbon de bois"),
    dishes: [
      {
        name: text("Koobideh Kabab", "Kabab koobideh"),
        price: 36,
        shortDescription: text("Ground beef", "Bœuf haché"),
        description: text("Charcoal-grilled ground beef, Grilled vegetables", "Bœuf haché grillé au charbon de bois, Légumes grillés"),
      },
      {
        name: text("Joojeh Kabab", "Kabab joojeh"),
        price: 38,
        shortDescription: text("Saffron chicken", "Poulet safrané"),
        description: text("Charcoal-grilled saffron-marinated Quebec chicken breast, Grilled vegetables", "Poitrine de poulet du Québec marinée au safran et grillée au charbon de bois, Légumes grillés"),
      },
      {
        name: text("Barg Kabab", "Kabab barg"),
        price: 55,
        shortDescription: text("Beef tenderloin", "Filet de bœuf"),
        description: text("Charcoal-grilled beef tenderloin, Grilled Vegetables", "Filet de bœuf grillé au charbon de bois, Légumes grillés"),
      },
      {
        name: text("Shishlik"),
        price: 65,
        shortDescription: text("Lamb chops", "Côtelettes d’agneau"),
        description: text("Charcoal-grilled Kamouraska Lamb Chops, Grilled Vegetables", "Côtelettes d’agneau de Kamouraska grillées au charbon de bois, Légumes grillés"),
      },
      {
        name: text("Branzino"),
        price: 75,
        shortDescription: text("Whole branzino", "Branzino entier"),
        description: text("Charcoal-grilled whole branzino, Pistachios & barberries, Served on traditional Northern Iranian rice, Smoke-cured with dried rice stalks", "Branzino entier grillé au charbon de bois, Pistaches et baies d’épine-vinette, Riz traditionnel du nord de l’Iran fumé aux tiges de riz séchées"),
      },
      {
        name: text("Qafqazi Wagyu", "Qafqazi de bœuf wagyu"),
        price: 85,
        shortDescription: text("Québec Wagyu from Rose Farm", "Wagyu québécois de Rose Farm"),
        description: text("Québec Wagyu from Rose Farm, pomegranate, walnuts and grilled vegetables", "Wagyu québécois de Rose Farm, Grenade et noix de Grenoble, Légumes grillés"),
        seasonal: true,
      },
    ],
  },
  {
    id: "slow-cooked",
    title: text("SLOW-COOKED", "Plats mijotés"),
    note: text("* Vegan option available", "* Option végétalienne offerte"),
    dishes: [
      {
        name: text("Duck Fesenjoon", "Fesenjoon de canard"),
        price: 48,
        shortDescription: text("Duck confit", "Canard confit"),
        description: text("Duck leg confit, Slow-cooked walnuts with pomegranate molasses", "Cuisse de canard confite, Noix de Grenoble mijotées à la mélasse de grenade"),
        veganOption: true,
      },
      {
        name: text("Kamouraska Lamb Ghormeh Sabzi", "Ghormeh sabzi à l’agneau de Kamouraska"),
        price: 55,
        shortDescription: text("Lamb shank", "Jarret d’agneau"),
        description: text("Braised lamb shank, Five-herb sauce, Red beans, Dried lime", "Jarret d’agneau braisé, Sauce aux cinq herbes, Haricots rouges, Lime séchée"),
        veganOption: true,
      },
      {
        name: text("Morasa Polo with Lamb Neck", "Morasa polo au collier d’agneau"),
        price: 65,
        shortDescription: text("Lamb neck", "Cou d’agneau"),
        description: text("Quebec lamb neck, Barberry, Pistachios, Almond, Saffron, Orange peel, Carrot, Northern Iranian rice", "Collier d’agneau du Québec, Baies d’épine-vinette, Pistaches, Amandes, Safran, Zeste d’orange, Carottes, Riz du nord de l’Iran"),
        seasonal: true,
      },
    ],
  },
  {
    id: "accompaniments",
    title: text("ACCOMPANIMENTS", "Accompagnements"),
    dishes: [
      {
        name: text("Saffron Rice", "Riz au safran"),
        price: 9,
        shortDescription: text("Saffron rice", "Riz safrané"),
        description: text("Northern Iranian Rice, Saffron", "Riz du nord de l’Iran, Safran"),
      },
      {
        name: text("Salad Shirazi", "Salade shirazi"),
        price: 12,
        shortDescription: text("Chopped salad", "Salade hachée"),
        description: text("Cucumber, Tomato, Onion, Mint, Verjus", "Concombre, Tomate, Oignon, Menthe, Verjus"),
      },
      {
        name: text("Maast-o-Moosir"),
        price: 7,
        shortDescription: text("Shallot yogurt", "Yogourt, Échalotes"),
        description: text("House-Made Yogurt, Persian shallots", "Yogourt maison, Échalotes persanes"),
      },
      {
        name: text("Mirza Ghasemi"),
        price: 7,
        shortDescription: text("Smoked eggplant", "Aubergine fumée"),
        description: text("Smoked eggplant, Tomato, Garlic", "Aubergine fumée, Tomate, Ail"),
      },
      {
        name: text("Borani Esfenaj"),
        price: 7,
        shortDescription: text("Spinach yogurt", "Yogourt, Épinards"),
        description: text("House-Made Yogurt, Spinach, Spices", "Yogourt maison, Épinards, Épices"),
      },
      {
        name: text("Sir Torshi"),
        price: 7,
        shortDescription: text("Pickled garlic", "Ail mariné"),
        description: text("Aged pickled garlic", "Ail mariné vieilli"),
      },
      {
        name: text("Torshi Naz Khaton"),
        price: 7,
        shortDescription: text("Pickled vegetables", "Légumes marinés"),
        description: text("Chopped mixed vegetables pickled with spices", "Légumes hachés marinés aux épices"),
      },
      {
        name: text("Torshi Quebec Spicy Albaloo", "Torshi épicé de griottes du Québec"),
        price: 7,
        shortDescription: text("Pickled cherries", "Griottes marinées"),
        description: text("Pickled Quebec sour cherry with jalapeno", "Griottes du Québec marinées au piment jalapeño"),
      },
      {
        name: text("Barberry and Onion Torshi", "Torshi d’épine-vinette et d’oignon"),
        price: 7,
        shortDescription: text(
          "Pickled barberries",
          "Épines-vinettes marinées",
        ),
        description: text("Pickled Barberry with Red onion", "Baies d’épine-vinette marinées à l’oignon rouge"),
      },
      {
        name: text("Mixed Platter — 3 / 6", "Assortiment — 3 ou 6"),
        price: [
          {
            name: text(
              "Side Mix Platter — 3 sides",
              "Assiette de 3 accompagnements",
            ),
            price: 20,
          },
          {
            name: text(
              "Side Mix Platter — 6 sides",
              "Assiette de 6 accompagnements",
            ),
            price: 35,
          },
        ],
        shortDescription: text("Assorted sides", "Accompagnements variés"),
        description: text("Choose from any of the $7 accompaniments.", "Au choix parmi les accompagnements à 7 $."),
      },
    ],
  },
];

export const dessertCourse = {
  id: "desserts",
  title: text("Desserts"),
  dishes: [
    {
      name: text("Faloodeh"),
      price: 14,
      description: text(
        "Frozen rice vermicelli, Lime and rosewater syrup, Poached barberries, Lime",
        "Vermicelles de riz glacés, Sirop à la lime et à l’eau de rose, Épines-vinettes pochées, Lime",
      ),
    },
    {
      name: text("Persian Love Cake"),
      price: 18,
      description: text(
        "Cardamom financier, Rosewater labneh cream, Poached pear, Pistachios",
        "Financier à la cardamome, Crème de labneh à l’eau de rose, Poire pochée, Pistaches",
      ),
    },
    {
      name: text("Chocolate Date Cake", "Gâteau au chocolat et aux dattes"),
      price: 21,
      description: text(
        "Chocolate and date cake, Chocolate date sauce, Sesame halva ice cream, Sesame brittle",
        "Gâteau au chocolat et aux dattes, Sauce chocolat-dattes, Crème glacée au halva de sésame, Croquant au sésame",
      ),
    },
    {
      name: text("Bastani Sonnati"),
      price: 21,
      description: text(
        "Saffron, Rose and pistachio ice cream, Clotted cream, Ghorabieh, Freeze-dried raspberry",
        "Crème glacée au safran, À la rose et à la pistache, Crème caillée, Ghorabieh, Framboises lyophilisées",
      ),
    },
    {
      name: text("Beh"),
      price: 21,
      description: text(
        "Poached quince, Orange blossom custard, Butter crumble, Sea buckthorn sauce",
        "Coing poché, Crème à la fleur d’oranger, Crumble au beurre, Sauce à l’argousier",
      ),
    },
  ] satisfies DinnerMenuItem[],
};
