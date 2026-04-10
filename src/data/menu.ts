import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // --- FRÜHSTÜCK ---
  {
    id: 1,
    name: "Palmenhaus Frühstück",
    price: 14.50,
    cat: 'Essn',
    subCat: 'Frühstück',
    info: "Schinken, Käse, weiches Ei, Butter, Marmelade, 1 Gebäck & 1 Glas Orangensaft.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/Gregor-Lechner-PH_H16_Terrasse_01_2470135_J9-1536x1152.jpg",
    translations: {
      en: {
        name: "Palmenhaus Breakfast",
        info: "Ham, cheese, soft-boiled egg, butter, jam, 1 pastry & 1 glass of orange juice.",
        subCat: "Breakfast"
      }
    }
  },
  {
    id: 2,
    name: "Wiener Frühstück",
    price: 9.50,
    cat: 'Essn',
    subCat: 'Frühstück',
    info: "Butter, Marmelade, weiches Ei & 2 Gebäck.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Viennese Breakfast",
        info: "Butter, jam, soft-boiled egg & 2 pastries.",
        subCat: "Breakfast"
      }
    }
  },

  // --- VORSPEISEN & SUPPEN ---
  {
    id: 3,
    name: "Rinderkraftbrühe",
    price: 6.50,
    cat: 'Essn',
    subCat: 'Vorspeisen & Suppen',
    info: "Mit Frittaten oder Grießnockerl.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Beef Consommé",
        info: "With sliced pancakes or semolina dumplings.",
        subCat: "Starters & Soups"
      }
    }
  },
  {
    id: 4,
    name: "Gebackener Camembert",
    price: 11.50,
    cat: 'Essn',
    subCat: 'Vorspeisen & Suppen',
    info: "Mit Preiselbeeren und kleinem Blattsalat.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    dietary: ['veggie'],
    translations: {
      en: {
        name: "Fried Camembert",
        info: "With cranberries and a small side salad.",
        subCat: "Starters & Soups"
      }
    }
  },

  // --- HAUPTSPEISEN ---
  {
    id: 5,
    name: "Wiener Schnitzel vom Kalb",
    price: 24.50,
    cat: 'Essn',
    subCat: 'Hauptspeisen',
    info: "In der Pfanne gebacken, mit Petersilerdäpfeln und Preiselbeeren.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/Gregor-Lechner-PH_H16_Terrasse_01_2470135_J9-1536x1152.jpg",
    isFeatured: true,
    translations: {
      en: {
        name: "Wiener Schnitzel (Veal)",
        info: "Pan-fried veal schnitzel with parsley potatoes and cranberries.",
        subCat: "Main Courses"
      }
    }
  },
  {
    id: 6,
    name: "Original Wiener Tafelspitz",
    price: 22.50,
    cat: 'Essn',
    subCat: 'Hauptspeisen',
    info: "Mit Röstkartoffeln, Schnittlauchsauce und Apfelkren.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Original Viennese Tafelspitz",
        info: "Boiled beef with roasted potatoes, chive sauce, and apple horseradish.",
        subCat: "Main Courses"
      }
    }
  },
  {
    id: 7,
    name: "Gegrilltes Zanderfilet",
    price: 21.50,
    cat: 'Essn',
    subCat: 'Hauptspeisen',
    info: "Auf cremigem Bärlauchrisotto und Kirschtomaten.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/Gregor-Lechner-PH_H16_Terrasse_01_2470135_J9-1536x1152.jpg",
    dietary: ['glutenfree'],
    translations: {
      en: {
        name: "Grilled Pike-Perch Fillet",
        info: "On creamy wild garlic risotto and cherry tomatoes.",
        subCat: "Main Courses"
      }
    }
  },
  {
    id: 8,
    name: "Linseneintopf",
    price: 14.50,
    cat: 'Essn',
    subCat: 'Hauptspeisen',
    info: "Mit Semmelknödel und Speck (auf Wunsch vegetarisch).",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Lentil Stew",
        info: "With bread dumplings and bacon (vegetarian on request).",
        subCat: "Main Courses"
      }
    }
  },

  // --- SAISONALE HIGHLIGHTS ---
  {
    id: 101,
    name: "Spargelcremesuppe",
    price: 8.50,
    cat: 'Essn',
    subCat: 'Saisonale Highlights',
    info: "Frischer Marchfelder Spargel, Obers, Croutons.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    dietary: ['veggie'],
    isFeatured: true,
    translations: {
      en: {
        name: "Cream of Asparagus Soup",
        info: "Fresh Marchfeld asparagus, cream, croutons.",
        subCat: "Seasonal Highlights"
      }
    }
  },

  // --- DESSERTS ---
  {
    id: 9,
    name: "Hausgemachter Apfelstrudel",
    price: 6.50,
    cat: 'Essn',
    subCat: 'Desserts',
    info: "Warm serviert, auf Wunsch mit Schlagobers oder Vanillesauce.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Homemade Apple Strudel",
        info: "Served warm, with whipped cream or vanilla sauce on request.",
        subCat: "Desserts"
      }
    }
  },
  {
    id: 10,
    name: "Palmenhaus Torte",
    price: 7.50,
    cat: 'Essn',
    subCat: 'Desserts',
    info: "Unsere Haustorte mit Schokolade und Marille.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Palmenhaus Cake",
        info: "Our house cake with chocolate and apricot.",
        subCat: "Desserts"
      }
    }
  },

  // --- KAFFEE & GETRÄNKE ---
  {
    id: 11,
    name: "Wiener Melange",
    price: 4.80,
    cat: 'Durscht',
    subCat: 'Kaffee',
    info: "Verlängerter mit Milchschaum.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Viennese Melange",
        info: "Espresso with steamed milk and foam.",
        subCat: "Coffee"
      }
    }
  },
  {
    id: 12,
    name: "Einspänner",
    price: 5.20,
    cat: 'Durscht',
    subCat: 'Kaffee',
    info: "Großer Mokka im Glas mit Schlagobershaube.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/Gregor-Lechner-PH_H16_Terrasse_01_2470135_J9-1536x1152.jpg",
    translations: {
      en: {
        name: "Einspänner",
        info: "Double espresso in a glass with whipped cream.",
        subCat: "Coffee"
      }
    }
  },

  // --- WEINKARTE ---
  {
    id: 201,
    name: "Grüner Veltliner 'Palmenhaus'",
    price: 5.80,
    cat: 'Durscht',
    subCat: 'Weinkarte',
    info: "0,125l - Weingut Mayer am Pfarrplatz, Wien. Fruchtig, pfeffrig, klassisch.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Grüner Veltliner 'Palmenhaus'",
        info: "0.125l - Mayer am Pfarrplatz Winery, Vienna. Fruity, peppery, classic.",
        subCat: "Wine List"
      }
    }
  },
  {
    id: 202,
    name: "Wiener Gemischter Satz DAC",
    price: 6.20,
    cat: 'Durscht',
    subCat: 'Weinkarte',
    info: "0,125l - Weingut Wieninger. Vielschichtig, elegant, typisch Wienerisch.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Viennese Gemischter Satz DAC",
        info: "0.125l - Wieninger Winery. Complex, elegant, typically Viennese.",
        subCat: "Wine List"
      }
    }
  },
  {
    id: 13,
    name: "Ottakringer Wiener Original",
    price: 4.90,
    cat: 'Durscht',
    subCat: 'Bier',
    info: "0,5l vom Fass.",
    image: "https://www.palmenhaus.at/101/wp-content/uploads/2020/01/palmenhaus_edit-2-scaled.jpg",
    translations: {
      en: {
        name: "Ottakringer Beer",
        info: "0.5l draught beer.",
        subCat: "Beer"
      }
    }
  }
];
