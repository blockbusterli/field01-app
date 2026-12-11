export type StoreId = 'migros' | 'coop';
export type BodyZone = 'arms' | 'shoulders' | 'chest' | 'core' | 'legs';
export type WorkoutMode = 'home' | 'gym';
export type RecipeCategory = 'wraps' | 'cold' | 'bowls' | 'hacks' | 'pantry';

export interface GroceryCatalogItem {
  key: string;
  name: string;
  aliases: string[];
  defaultStore: StoreId;
  category: string;
  icon: string;
}

export interface ShopItem {
  id: string;
  name: string;
  icon: string;
  category: string;
  done: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  meta: string;
  settings: string;
  dietHack: string;
  kcal: number;
  protein: number;
  time: string;
  shelfLife: string;
  shopHint: string;
  icon: string;
  ingredients: { label: string; catalogKey?: string; store: StoreId }[];
  steps: string[];
}

export interface Exercise {
  id: string;
  zone: BodyZone;
  mode: WorkoutMode;
  name: string;
  equip: string;
  sets: string;
  restSec: number;
  cue: string;
  youtubeId: string;
}

export interface MealSlot {
  meal: string;
  kcal: number;
  protein: number;
  tag: string;
  isEatingOut?: boolean;
  isCheatDay?: boolean;
  isAway?: boolean;
  recipeId?: string;
}

export interface CalendarDayEntry {
  dateKey: string; // YYYY-MM-DD
  lunch: MealSlot;
  dinner: MealSlot;
}

export interface RunRecord {
  id: string;
  date: string;
  distKm: number;
  durationSec: number;
  paceSecPerKm: number;
  speedKmh: number;
  coords: [number, number][];
}

export const GROCERY_CATALOG: GroceryCatalogItem[] = [
  { key: 'carrot', name: 'Rüebli', aliases: ['rüebli', 'karotten', 'karotte', 'möhren', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/carrot.png' },
  { key: 'tomato', name: 'Tomaten', aliases: ['tomaten', 'tomate', 'cherrytomaten', 'salat', 'sugo'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/tomato.png' },
  { key: 'chicken', name: 'Pouletbrüstli', aliases: ['poulet', 'pouletbrust', 'pouletbrüstli', 'hähnchen', 'truten', 'fleisch'], defaultStore: 'migros', category: 'kühlregal', icon: './assets/icons/chicken.png' },
  { key: 'skyr', name: 'Magerquark / Skyr', aliases: ['skyr', 'magerquark', 'quark', 'joghurt', 'hüttenkäse', 'feta', 'oh'], defaultStore: 'migros', category: 'kühlregal', icon: './assets/icons/skyr.png' },
  { key: 'flatbread', name: 'Grosse Vollkorn-Wraps', aliases: ['fladenbrot', 'fladenbrote', 'wrap', 'wraps', 'dönerbrot', 'pita'], defaultStore: 'coop', category: 'bäckerei', icon: './assets/icons/flatbread.png' },
  { key: 'berries', name: 'TK-Beeren Mix', aliases: ['beeren', 'tk-beeren', 'blaubeeren', 'himbeeren', 'shake'], defaultStore: 'migros', category: 'tiefkühler', icon: './assets/icons/berries.png' },
  { key: 'fries', name: 'Kartoffeln / Süsskartoffel', aliases: ['pommes', 'süsskartoffel', 'härdöpfel', 'kartoffeln', 'airfryer'], defaultStore: 'migros', category: 'tiefkühler', icon: './assets/icons/fries.png' },
  { key: 'doner', name: 'Döner- & Orient-Gewürz', aliases: ['döner', 'gewürz', 'rotkohl', 'knoblauch', 'zwiebel', 'sojasauce'], defaultStore: 'migros', category: 'vorrat', icon: './assets/icons/doner.png' },
  { key: 'burger', name: 'Vollkorn-Buns & Rindshack', aliases: ['burger', 'bun', 'buns', 'rinderhack', 'rindshack', 'mostbröckli', 'cervelat'], defaultStore: 'coop', category: 'bäckerei', icon: './assets/icons/burger.png' }
];

export const RECIPES: Recipe[] = [
  // --- KATEGORIE A: BURGER & WRAPS (FAKEAWAYS) ---
  {
    id: 'cc01',
    title: 'High-Protein Beefburger mit Airfryer-Pommes',
    category: 'wraps',
    meta: 'beef · airfryer · volume-food',
    settings: 'Airfryer Pommes: 190°C | 15–20 Min. · Fleisch: Pfanne 3–4 Min./Seite',
    dietHack: 'Mageres Rindshack (5% Fett), Protein-BBQ-Mayo aus Magerquark & fettfreie Airfryer-Pommes statt Fast-Food-Fettbad.',
    kcal: 620,
    protein: 48,
    time: '20 Min',
    shelfLife: 'Frisch geniessen',
    shopHint: 'Migros + Coop (Bun)',
    icon: './assets/icons/burger.png',
    ingredients: [
      { label: '150g Rindshackfleisch mager (max. 5% Fett)', catalogKey: 'burger', store: 'migros' },
      { label: '1 Vollkorn-Burgerbrötchen', catalogKey: 'burger', store: 'coop' },
      { label: 'Festkochende Kartoffeln + 1 TL Olivenöl', catalogKey: 'fries', store: 'migros' },
      { label: '3 EL Magerquark, Tomatenmark, Senf, ger. Paprika, Knoblauch', catalogKey: 'skyr', store: 'migros' },
      { label: 'Eisbergsalat, Tomaten, rote Zwiebeln', catalogKey: 'tomato', store: 'migros' }
    ],
    steps: [
      'Kartoffeln in Stifte schneiden, mit 1 TL Olivenöl & Salz mischen und im Airfryer bei 190°C 15–20 Min. knusprig backen.',
      'Rindshack zu einem Patty formen, würzen und 3–4 Min. pro Seite braten.',
      'Magerquark mit Tomatenmark, Senf, Paprika, Knoblauch, Salz & Pfeffer glatt rühren.',
      'Vollkorn-Bun anrösten, belegen und mit den Airfryer-Pommes servieren.'
    ]
  },
  {
    id: 'r_doner',
    title: 'Homemade High-Protein Döner',
    category: 'wraps',
    meta: 'poulet · airfryer · sandwich-toaster',
    settings: 'Airfryer Poulet: 200°C | 10 Min. · Sandwich-Toaster: 2 Min.',
    dietHack: 'Knuspriges Poulet aus dem Airfryer & leichte Skyr-Knoblauch-Sauce statt ölige Imbiss-Sauce – voller Döner-Genuss.',
    kcal: 540,
    protein: 48,
    time: '15 Min',
    shelfLife: 'Fleisch 3 Tage im Kühlschrank haltbar',
    shopHint: 'Migros + Coop (Fladenbrot)',
    icon: './assets/icons/doner.png',
    ingredients: [
      { label: '180g Pouletgeschnetzeltes', catalogKey: 'chicken', store: 'migros' },
      { label: '1 grosses Fladenbrot / XXL Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '100g Skyr + Knoblauch + Zitrone', catalogKey: 'skyr', store: 'migros' },
      { label: 'Rotkohl, Tomaten, Gurke, Eisbergsalat', catalogKey: 'tomato', store: 'migros' },
      { label: '1 TL Döner-Gewürz + 1 TL Olivenöl', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Poulet mit Döner-Gewürz & 1 TL Öl mischen → 10 Min. bei 200°C im Airfryer kross garen.',
      'Skyr mit Knoblauch, Zitrone, Salz & Pfeffer zur cremigen Sauce rühren.',
      'Fladenbrot füllen und 2 Min. im Sandwich-Toaster knusprig pressen.'
    ]
  },
  {
    id: 'cc02',
    title: 'Griechischer "Poulet-Gyros"-Wrap',
    category: 'wraps',
    meta: 'poulet · airfryer · meal-prep',
    settings: 'Airfryer: 180°C | 12 Min. · Wrap-Finish: 200°C | 2 Min.',
    dietHack: 'Mageres Poulet ohne Zusatzfett kross aus dem Airfryer + selbstgemachtes Magerquark-Tzatziki.',
    kcal: 530,
    protein: 49,
    time: '15 Min',
    shelfLife: '2 Tage im Kühlschrank',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/doner.png',
    ingredients: [
      { label: '1 grosser Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '150g Pouletbrüstli in Streifen + Sojasauce, Oregano, Knoblauch', catalogKey: 'chicken', store: 'migros' },
      { label: '3 EL Magerquark + 1/4 Gurke geraspelt + 30g Feta Light', catalogKey: 'skyr', store: 'migros' },
      { label: 'Tomaten, Gurken, rote Zwiebeln', catalogKey: 'tomato', store: 'migros' }
    ],
    steps: [
      'Poulet in Sojasauce, Oregano & Knoblauch marinieren → 12 Min. bei 180°C im Airfryer garen.',
      'Magerquark mit ausgedrückter Gurke, Knoblauch & Salz zu Tzatziki rühren.',
      'Wrap füllen, einrollen und 2 Min. bei 200°C im Airfryer knusprig finishen.'
    ]
  },
  {
    id: 'cc03',
    title: 'Veggie-Volumen-Wrap mit Hüttenkäse',
    category: 'wraps',
    meta: 'veggie · volume-food · airfryer',
    settings: 'Airfryer Gemüse: 190°C | 12–15 Min.',
    dietHack: 'Viel geröstetes Airfryer-Gemüse für maximales Volumen + fettarmer Hüttenkäse schmilzt cremig an.',
    kcal: 410,
    protein: 24,
    time: '15 Min',
    shelfLife: 'Frisch',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/flatbread.png',
    ingredients: [
      { label: '1 grosser Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '100g Hüttenkäse fettarm', catalogKey: 'skyr', store: 'migros' },
      { label: '1/2 Zucchetti, 1/2 Peperoni, 3–4 Broccoli-Röschen', catalogKey: 'carrot', store: 'migros' }
    ],
    steps: [
      'Gemüse klein schneiden, würzen und 12–15 Min. bei 190°C im Airfryer rösten.',
      'Hüttenkäse würzen, auf dem Wrap verstreichen, heisses Gemüse darauf geben und stramm rollen.'
    ]
  },
  {
    id: 'cc04',
    title: 'High-Protein Steak & Rice Burrito',
    category: 'wraps',
    meta: 'beef · carbs · airfryer',
    settings: 'Pfanne: 3 Min. · Wrap-Finish Airfryer: 200°C | 2–3 Min.',
    dietHack: 'Mageres Rinds-Huftsteak + abgekühlter Vortags-Reis (resistente Stärke) + scharfe Quark-Salsa.',
    kcal: 590,
    protein: 47,
    time: '15 Min',
    shelfLife: '2 Tage haltbar',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/doner.png',
    ingredients: [
      { label: '1 grosser Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '150g Rinds-Huftsteak in Streifen', catalogKey: 'burger', store: 'migros' },
      { label: '3–4 EL vorgekochter Basmati-Reis (abgekühlt)', store: 'migros' },
      { label: '1/2 Peperoni, 1/2 Zwiebel, 2 EL Magerquark, 2 EL scharfe Salsa', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Steakstreifen mit Peperoni & Zwiebeln 2–3 Min. scharf anbraten, kalten Reis kurz mitwärmen.',
      'Magerquark mit Salsa verrühren, auf den Wrap streichen, füllen & 2–3 Min. bei 200°C im Airfryer backen.'
    ]
  },
  {
    id: 'cc05',
    title: 'Crispy Chicken Burger mit Fitness-Coleslaw',
    category: 'wraps',
    meta: 'poulet · crunch · airfryer',
    settings: 'Airfryer: 200°C | 12–15 Min. (einmal wenden)',
    dietHack: 'Poulet in ungesüssten Cornflakes fettfrei im Airfryer gebacken + leichter Quark-Senf-Coleslaw.',
    kcal: 550,
    protein: 49,
    time: '18 Min',
    shelfLife: 'Coleslaw 3 Tage haltbar',
    shopHint: 'Migros + Coop (Bun)',
    icon: './assets/icons/burger.png',
    ingredients: [
      { label: '1 Vollkorn-Burgerbrötchen (Coop)', catalogKey: 'burger', store: 'coop' },
      { label: '150g Pouletbrüstli, 1 Eiweiss, 20g ungesüsste Cornflakes', catalogKey: 'chicken', store: 'migros' },
      { label: 'Coleslaw: 100g Weisschabis, 30g Rüebli, 3 EL Magerquark, Senf, Apfelessig', catalogKey: 'carrot', store: 'migros' }
    ],
    steps: [
      'Weisschabis & Rüebli raspeln, mit Magerquark, Senf & Apfelessig mischen.',
      'Poulet in Eiweiss, dann in zerbröselten Cornflakes wenden → 12–15 Min. bei 200°C im Airfryer.',
      'Bun anrösten und mit Eisbergsalat, Crispy Chicken & Coleslaw stapeln.'
    ]
  },
  {
    id: 'cc06',
    title: 'High-Protein Teriyaki Burger',
    category: 'wraps',
    meta: 'beef · asian-style · warm',
    settings: 'Pfanne: 3–4 Min./Seite · Glaze: 1 Min. einkochen',
    dietHack: 'Zuckerfreie Teriyaki-Reduktion aus Sojasauce, Ingwer & minimal Stärke statt Zucker-Fertigsauce.',
    kcal: 540,
    protein: 43,
    time: '15 Min',
    shelfLife: 'Frisch',
    shopHint: 'Migros + Coop (Bun)',
    icon: './assets/icons/burger.png',
    ingredients: [
      { label: '150g Rindshackfleisch mager (5% Fett) + 1 Vollkorn-Bun', catalogKey: 'burger', store: 'migros' },
      { label: '1 Scheibe frische Ananas, Frühlingszwiebeln, Eisbergsalat', store: 'migros' },
      { label: 'Glaze: 2 EL Sojasauce, Ingwer, Knoblauch, 1/4 TL Stärke', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Patty 3–4 Min. pro Seite braten, Ananas kurz mitanbraten.',
      'Glaze-Zutaten 1 Min. aufkochen bis sie eindicken, übers Patty geben und im Bun anrichten.'
    ]
  },
  {
    id: 'cc07',
    title: 'High-Protein Rinds-Shawarma-Wrap',
    category: 'wraps',
    meta: 'beef · oriental · airfryer',
    settings: 'Airfryer Fleisch: 200°C | 10–12 Min.',
    dietHack: 'Hauchdünnes Rinds-Huftsteak mit Zimt/Kreuzkümmel + leichte Quark-Tahini-Zitronen-Sauce.',
    kcal: 545,
    protein: 46,
    time: '15 Min',
    shelfLife: '2 Tage im Kühlschrank',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/doner.png',
    ingredients: [
      { label: '1 grosser Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '150g Rinds-Huftsteak in hauchdünnen Streifen', catalogKey: 'burger', store: 'migros' },
      { label: '3 EL Magerquark, 1 TL Tahini, Zitronensaft', catalogKey: 'skyr', store: 'migros' },
      { label: 'Kreuzkümmel, Koriander, Prise Zimt, Paprika, Tomaten, Zwiebeln', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Fleisch mit Gewürzen & Sojasauce marinieren → 10–12 Min. bei 200°C im Airfryer.',
      'Magerquark, Tahini & Zitrone verrühren, Wrap füllen und einrollen.'
    ]
  },
  {
    id: 'cc08',
    title: '5-Minuten Wrap-Pizza Margerita Deluxe',
    category: 'wraps',
    meta: 'veggie · quick · airfryer',
    settings: 'Airfryer: 200°C | 5–7 Min.',
    dietHack: 'Dünner Vollkorn-Wrap statt schwerem Hefeteig + proteinreicher Mozzarella Light.',
    kcal: 470,
    protein: 36,
    time: '7 Min',
    shelfLife: 'Sofort knusprig',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/flatbread.png',
    ingredients: [
      { label: '1 Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: '3 EL passierte Tomaten (Sugo) + Oregano + Basilikum', catalogKey: 'tomato', store: 'migros' },
      { label: '150g Mozzarella Light', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Wrap mit Sugo bestreichen, würzen und mit Mozzarella Light belegen.',
      '5–7 Min. bei 200°C im Airfryer backen bis der Rand kross ist.'
    ]
  },

  // --- KATEGORIE B: KALT & OFFICE ---
  {
    id: 'cc09',
    title: 'Appenzeller "Mostbröckli-Gourmet"-Sandwich',
    category: 'cold',
    meta: 'swiss-style · kalt · no-cook',
    settings: 'Kein Kochen (3 Min.)',
    dietHack: 'Schweizer Mostbröckli (~35g Protein/100g, minimal Fett) + Frischkäse Light + Granny Smith Apfel.',
    kcal: 390,
    protein: 34,
    time: '4 Min',
    shelfLife: 'Ideal fürs Büro / unterwegs',
    shopHint: 'Migros',
    icon: './assets/icons/flatbread.png',
    ingredients: [
      { label: '2 Scheiben Vollkorn-Roggenbrot oder Proteinbrot', catalogKey: 'flatbread', store: 'migros' },
      { label: '60g Schweizer Mostbröckli', catalogKey: 'burger', store: 'migros' },
      { label: '2 EL Frischkäse Light, 1/2 saurer Apfel, Rucola, Senf', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Frischkäse Light mit Senf auf beide Brotscheiben streichen.',
      'Mit Rucola, dünnen Apfelscheiben & Mostbröckli belegen, pfeffern.'
    ]
  },
  {
    id: 'cc10',
    title: 'Original High-Protein Eibrot (Zerstampf-Trick)',
    category: 'cold',
    meta: 'veggie · kalt · frühstück/lunch',
    settings: 'Eier kochen & abkühlen',
    dietHack: 'Zerstampf-Trick: Gekochtes Eigelb mit Magerquark & Senf emulgiert zu sämiger Creme ganz ohne Mayo.',
    kcal: 440,
    protein: 32,
    time: '10 Min',
    shelfLife: 'Creme 2 Tage im Kühlschrank',
    shopHint: 'Migros',
    icon: './assets/icons/skyr.png',
    ingredients: [
      { label: '2 Scheiben Vollkorn- oder Proteinbrot', store: 'migros' },
      { label: '3 hartgekochte Eier + Schnittlauch', store: 'migros' },
      { label: '2–3 EL Magerquark + 1 TL Senf', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Eigelb mit einer Gabel zerdrücken und mit Magerquark, Senf, Salz & Pfeffer cremig rühren.',
      'Eiweiss fein würfeln, mit Schnittlauch unterheben und aufs Brot streichen.'
    ]
  },

  // --- KATEGORIE C: TELLERGERICHTE, PASTA & BOWLS ---
  {
    id: 'cc11',
    title: 'High-Protein Zucchetti-Lasagne',
    category: 'bowls',
    meta: 'beef · volume-food · meal-prep',
    settings: 'Ofen: 200°C Ober-/Unterhitze | 30–35 Min.',
    dietHack: 'Zucchetti-Streifen statt Pastablätter & gewürzter Hüttenkäse Light statt schwerer Béchamel (2 Portionen!).',
    kcal: 490,
    protein: 52,
    time: '40 Min (2 Portionen)',
    shelfLife: '4 Tage Kühlschrank / einfrierbar',
    shopHint: 'Migros',
    icon: './assets/icons/tomato.png',
    ingredients: [
      { label: '2 grosse Zucchetti längs gehobelt', store: 'migros' },
      { label: '400g Rindshackfleisch mager + 1 Dose gehackte Tomaten', catalogKey: 'tomato', store: 'migros' },
      { label: '250g Hüttenkäse fettarm + 100g Mozzarella Light', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Zucchetti-Scheiben leicht salzen & abtupfen. Hackfleisch mit Zwiebel, Knoblauch & Tomaten anbraten.',
      'Abwechselnd Bolo, Zucchetti & gewürzten Hüttenkäse schichten, mit Mozzarella Light toppen.',
      '30–35 Min. bei 200°C im Ofen backen.'
    ]
  },
  {
    id: 'cc12',
    title: 'High-Protein Salmon & Tuna Poké Bowl',
    category: 'bowls',
    meta: 'fisch · no-cook · gourmet',
    settings: 'Kein Kochen (Reis abgekühlt)',
    dietHack: 'Cleane Soja-Limetten-Marinade & Spicy-Quark-Creme statt zuckerlastiger Restaurant-Saucen.',
    kcal: 570,
    protein: 45,
    time: '12 Min',
    shelfLife: 'Frisch geniessen',
    shopHint: 'Migros / Coop',
    icon: './assets/icons/skyr.png',
    ingredients: [
      { label: '70g Basmati-Reis (gekocht & abgekühlt)', store: 'migros' },
      { label: '80g Lachs & 80g Thunfisch (Sushiqualität)', store: 'coop' },
      { label: '40g Edamame, Gurke, 30g Mango, Sesam', store: 'migros' },
      { label: 'Sojasauce, Limette + 2 EL Magerquark & 1 TL Sriracha', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Fisch würfeln und 5 Min. in Sojasauce, Limette & Ingwer marinieren.',
      'Alles auf kaltem Reis anrichten und mit Quark-Sriracha & Sesam toppen.'
    ]
  },
  {
    id: 'cc13',
    title: 'Kräuter-Lammspiesse mit Minz-Tzatziki',
    category: 'bowls',
    meta: 'lamm · airfryer · high-protein',
    settings: 'Airfryer: 190°C | 8–10 Min. (einmal wenden)',
    dietHack: 'Magere Lammhüfte mit frischen Kräutern + fettfreier 0%-Joghurt-Minz-Dip.',
    kcal: 430,
    protein: 44,
    time: '15 Min',
    shelfLife: '2 Tage im Kühlschrank',
    shopHint: 'Migros',
    icon: './assets/icons/chicken.png',
    ingredients: [
      { label: '160g Lammhüfte gewürfelt + rote Zwiebel + Champignons', store: 'migros' },
      { label: 'Thymian, Rosmarin, Knoblauch, Zitrone, 1 TL Olivenöl', catalogKey: 'doner', store: 'migros' },
      { label: '150g griech. Joghurt 0% + frische Minze + 1/4 Gurke', catalogKey: 'skyr', store: 'migros' }
    ],
    steps: [
      'Lamm marinieren, mit Zwiebeln & Pilzen auf Spiesse stecken → 8–10 Min. bei 190°C im Airfryer.',
      'Joghurt mit Minze, Gurke & Knoblauch als Dip servieren.'
    ]
  },
  {
    id: 'cc14',
    title: 'High-Protein Basmati-Beef-Express (One-Pan)',
    category: 'bowls',
    meta: 'beef · quick · meal-prep',
    settings: 'Pfanne: 10 Min.',
    dietHack: 'Kaltgestellter Vortags-Reis (stabile Energie) + glänzende zuckerfreie Soja-Ingwer-Glaze.',
    kcal: 540,
    protein: 42,
    time: '10 Min',
    shelfLife: '3 Tage Meal-Prep',
    shopHint: 'Migros',
    icon: './assets/icons/burger.png',
    ingredients: [
      { label: '150g Rindshackfleisch mager + 120g gekochter Basmati-Reis (kalt)', catalogKey: 'burger', store: 'migros' },
      { label: '1/2 Peperoni, Frühlingszwiebel, Handvoll Spinat', store: 'migros' },
      { label: 'Sojasauce, Austernsauce, Ingwer, Knoblauch, 1/2 TL Stärke', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Rindshack & Peperoni scharf anbraten, kalten Reis & Spinat dazugeben.',
      'Glaze darübergiessen, 1–2 Min. einkochen lassen und mit Frühlingszwiebeln servieren.'
    ]
  },

  // --- KATEGORIE D: BOLOGNESE-ALTERNATIVEN & WURST-HACKS ---
  {
    id: 'cc15',
    title: 'Ultratrockene "Crispy Truten-Bolo"',
    category: 'hacks',
    meta: 'poulet/truten · quick · asian-style',
    settings: 'Pfanne: 10 Min.',
    dietHack: 'Mageres Trutenhack ohne Öl kross braten + Umami-Soja-Tomatenmark-Reduktion.',
    kcal: 480,
    protein: 44,
    time: '10 Min',
    shelfLife: '3 Tage Meal-Prep',
    shopHint: 'Migros',
    icon: './assets/icons/chicken.png',
    ingredients: [
      { label: '150g Trutenhackfleisch', catalogKey: 'chicken', store: 'migros' },
      { label: '70g Basmati-Reis oder Protein-Pasta + 1/2 Peperoni', store: 'migros' },
      { label: '2 EL Sojasauce, 1 TL Tomatenmark, Chili, Ingwer, Knoblauch', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Trutenhack ohne Öl bei starker Hitze kross anbraten.',
      'Gemüse & Tomatenmark kurz mitrösten, mit Sojasauce einkochen und über Reis/Pasta geben.'
    ]
  },
  {
    id: 'cc16',
    title: '"High-Fiber" Rote-Linsen-Bolognese',
    category: 'hacks',
    meta: 'veggie · volume-food · meal-prep',
    settings: 'Topf: 15–20 Min. köcheln',
    dietHack: 'Rote Linsen kochen in 15 Min. weich, ähneln Hackfleisch & liefern massig Ballaststoffe + Protein (2 Portionen).',
    kcal: 380,
    protein: 22,
    time: '20 Min (2 Portionen)',
    shelfLife: '4 Tage Kühlschrank / einfrierbar',
    shopHint: 'Migros (Vorrat)',
    icon: './assets/icons/carrot.png',
    ingredients: [
      { label: '100g rote Linsen (Vorrat) + 1 Dose gehackte Tomaten', catalogKey: 'tomato', store: 'migros' },
      { label: '1 Rüebli & Sellerie geraspelt, Zwiebel, Knoblauch', catalogKey: 'carrot', store: 'migros' },
      { label: '2 EL Tomatenmark, 250ml Bouillon, Oregano, Basilikum', store: 'migros' }
    ],
    steps: [
      'Gemüse in 1 TL Olivenöl andünsten, Tomatenmark mitrösten.',
      'Rohe Linsen, Tomaten & Bouillon zugeben und 15 Min. sämig köcheln lassen.'
    ]
  },
  {
    id: 'cc17',
    title: 'Airfryer-Cervelat mit Fitness-Coleslaw',
    category: 'hacks',
    meta: 'swiss-style · airfryer · wurst-hack',
    settings: 'Airfryer: 190°C | 8–10 Min.',
    dietHack: 'Truten-Cervelat (<10g Fett) ohne Zusatzfett aus dem Airfryer + volumenreicher Magerquark-Coleslaw.',
    kcal: 360,
    protein: 28,
    time: '10 Min',
    shelfLife: 'Sofort ready',
    shopHint: 'Migros',
    icon: './assets/icons/fries.png',
    ingredients: [
      { label: '1 Truten-Cervelat (oder klassischer Cervelat)', catalogKey: 'burger', store: 'migros' },
      { label: '150g Fitness-Coleslaw (Weisschabis, Rüebli, Magerquark, Senf)', catalogKey: 'carrot', store: 'migros' }
    ],
    steps: [
      'Cervelat an den Enden kreuzweise einschneiden → 8–10 Min. bei 190°C im Airfryer.',
      'Mit scharfem Senf & Fitness-Coleslaw servieren.'
    ]
  },

  // --- SCHNELLE 5–10 MIN. HEALTHY REZEPTE (MITTAG & ABEND) ---
  {
    id: 'q01',
    title: '10-Min Airfryer Lachs- & Brokkoli-Würfel',
    category: 'bowls',
    meta: 'fisch · 10 min · airfryer',
    settings: 'Airfryer: 195°C | 8–10 Min. (einmal schütteln)',
    dietHack: 'Gesunde Omega-3-Fette & Top-Protein in 10 Minuten ohne Abwasch – optional mit 2-Min-Reis.',
    kcal: 460,
    protein: 38,
    time: '10 Min',
    shelfLife: 'Frisch',
    shopHint: 'Migros / Coop',
    icon: './assets/icons/skyr.png',
    ingredients: [
      { label: '160g Lachsfilet ohne Haut in Würfeln', store: 'migros' },
      { label: '1 grosse Handvoll Brokkoliröschen', store: 'migros' },
      { label: '1 EL Sojasauce, 1 TL Sesamöl, Knoblauch, Sesam', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Lachs- und Brokkoliwürfel mit Sojasauce & Öl mischen.',
      '8–10 Min. bei 195°C im Airfryer garen, mit Sesam bestreuen.'
    ]
  },
  {
    id: 'q02',
    title: '8-Min Hüttenkäse-Omelett mit Tomaten',
    category: 'hacks',
    meta: 'veggie · 8 min · pfanne',
    settings: 'Pfanne: 6–8 Min. mittlere Hitze',
    dietHack: 'Hüttenkäse direkt in die Eier gerührt macht das Omelett super fluffig & liefert fast 40g Protein.',
    kcal: 380,
    protein: 36,
    time: '8 Min',
    shelfLife: 'Sofort ready',
    shopHint: 'Migros (Kühlschrank-Vorrat)',
    icon: './assets/icons/tomato.png',
    ingredients: [
      { label: '3 Eier + 100g Hüttenkäse fettarm', catalogKey: 'skyr', store: 'migros' },
      { label: '1 Handvoll Cherrytomaten + Schnittlauch', catalogKey: 'tomato', store: 'migros' }
    ],
    steps: [
      'Eier mit Hüttenkäse, Salz & Pfeffer verquirlen.',
      'Halbierte Tomaten kurz anbraten, Ei-Masse darübergiessen und bei kleiner Hitze stocken lassen.'
    ]
  },
  {
    id: 'q03',
    title: '10-Min Kichererbsen-Spinat-Spiegelei-Pfanne',
    category: 'pantry',
    meta: 'veggie · 10 min · vorrat',
    settings: 'Pfanne: 8–10 Min.',
    dietHack: 'Aus dem Vorratsschrank in 10 Minuten auf dem Tisch – kombiniert pflanzliches & tierisches Protein.',
    kcal: 440,
    protein: 32,
    time: '10 Min',
    shelfLife: 'Zutaten lange haltbar',
    shopHint: 'Migros (Vorrat)',
    icon: './assets/icons/carrot.png',
    ingredients: [
      { label: '1 Dose Kichererbsen (abgespült) + 2 Handvoll Spinat', store: 'migros' },
      { label: '2–3 Eier + 1 TL Olivenöl + Paprika & Kreuzkümmel', catalogKey: 'doner', store: 'migros' }
    ],
    steps: [
      'Kichererbsen 3–4 Min. scharf anbraten, Spinat kurz zusammenfallen lassen & würzen.',
      'Mulden drücken, Eier hineinschlagen und mit Deckel 4 Min. stocken lassen.'
    ]
  },
  {
    id: 'q04',
    title: '5-Min High-Protein Thunfisch-Hüttenkäse-Wrap',
    category: 'cold',
    meta: 'fisch · 5 min · mittag / büro',
    settings: 'Kein Kochen (5 Min.)',
    dietHack: 'Hüttenkäse + Senf ersetzen die komplette Mayo – ideal fürs schnelle Mittagessen.',
    kcal: 420,
    protein: 40,
    time: '5 Min',
    shelfLife: 'Perfekt zum Mitnehmen',
    shopHint: 'Migros + Coop (Wrap)',
    icon: './assets/icons/flatbread.png',
    ingredients: [
      { label: '1 Dose Thunfisch in Wasser + 3 EL Hüttenkäse', catalogKey: 'skyr', store: 'migros' },
      { label: '1 grosser Vollkorn-Wrap (Coop)', catalogKey: 'flatbread', store: 'coop' },
      { label: 'Gurke, Peperoni, 1 TL Senf, Zitronensaft', catalogKey: 'tomato', store: 'migros' }
    ],
    steps: [
      'Abgetropften Thunfisch mit Hüttenkäse, Senf, Zitrone & gewürfeltem Gemüse mischen.',
      'In den Wrap füllen und einrollen.'
    ]
  },
  {
    id: 'q05',
    title: '5-Min Räucherlachs & Hüttenkäse Bowl',
    category: 'cold',
    meta: 'fisch · 5 min · no-cook',
    settings: 'Kein Kochen (5 Min.)',
    dietHack: '42g Protein & gesunde Fette in 5 Minuten – hält stundenlang satt ohne Mittagstief.',
    kcal: 410,
    protein: 42,
    time: '5 Min',
    shelfLife: 'Kühlschrank-Vorrat',
    shopHint: 'Migros',
    icon: './assets/icons/skyr.png',
    ingredients: [
      { label: '150g Hüttenkäse fettarm + 100g Räucherlachs', catalogKey: 'skyr', store: 'migros' },
      { label: '1/2 Gurke, Cherrytomaten, Zitrone, Dill', catalogKey: 'tomato', store: 'migros' },
      { label: '1 Scheibe Vollkornbrot oder Reiswaffeln', store: 'migros' }
    ],
    steps: [
      'Hüttenkäse in eine Schüssel geben, Räucherlachs, Gurke & Tomaten darauf anrichten, mit Zitrone & Pfeffer würzen.'
    ]
  },

  // --- VORRAT & SHAKE ---
  {
    id: 'r_shake',
    title: 'Fr 07:00 Pre-Workout Power-Shake',
    category: 'pantry',
    meta: 'mixer · vorrat · 3 min',
    settings: 'Mixer: 30 Sek.',
    dietHack: 'Alle Zutaten monatelang haltbar – gibt leichte Energie fürs 07:00 Training ohne Völlegefühl.',
    kcal: 340,
    protein: 36,
    time: '3 Min',
    shelfLife: 'Zutaten Monate haltbar',
    shopHint: 'Migros (Vorrat)',
    icon: './assets/icons/berries.png',
    ingredients: [
      { label: '30g Whey Protein + 40g Haferflocken + 250ml Milch/Wasser', store: 'migros' },
      { label: '100g TK-Beeren Mix', catalogKey: 'berries', store: 'migros' }
    ],
    steps: [
      'Alles in den Mixer geben und 30 Sekunden cremig mixen.'
    ]
  }
];

export const PANTRY_STAPLES = [
  { group: 'tiefkühler (monate)', items: 'TK-Pouletbrust · TK-Süsskartoffel-Pommes · TK-Beeren · TK-Edamame & Gemüse · Eingefrorene Wraps/Fladenbrote' },
  { group: 'kühlschrank (1–3 wochen)', items: 'Magerquark / Migros Oh! Skyr · Hüttenkäse Light · Eier · Mozzarella Light · Mostbröckli · Rüebli' },
  { group: 'vorratsschrank (monate)', items: 'Whey Protein · Rote Linsen · Haferflocken · Basmati-Reis · gehackte Tomaten · Döner-/Orient-Gewürz · Sojasauce · Senf' }
];

// Real, verified embeddable YouTube form-demo IDs
export const EXERCISES: Exercise[] = [
  {
    id: 'ex_h1',
    zone: 'arms',
    mode: 'home',
    name: 'Kurzhantel Bizeps- & Hammer-Curls',
    equip: '2 Kurzhanteln',
    sets: '3 × 10–12',
    restSec: 60,
    cue: 'Ellbogen fix am Oberkörper lassen, oben 1 Sek. anspannen, kontrolliert absenken.',
    youtubeId: '8XLxfXROrTo'
  },
  {
    id: 'ex_h2',
    zone: 'arms',
    mode: 'home',
    name: 'Arm-Superset: Hammer-Curl + Trizeps',
    equip: '2 Kurzhanteln',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Perfekter Oberarm-Booster für zuhause: Bizeps & Trizeps direkt im Wechsel.',
    youtubeId: '6JKqBKuGaPc'
  },
  {
    id: 'ex_h3',
    zone: 'arms',
    mode: 'home',
    name: 'Overhead Trizeps-Drücken',
    equip: '1 Kurzhantel',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Der Trizeps macht 2/3 des Oberarms aus: Ellbogen eng am Kopf halten & sauber strecken.',
    youtubeId: 'MUj4O7wTXsM'
  },
  {
    id: 'ex_g1',
    zone: 'arms',
    mode: 'gym',
    name: 'Kabelzug / Kurzhantel Bizeps-Curls',
    equip: 'Gym / Kabelturm',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Konstante Spannung über die volle Bewegung – kein Schwung aus dem Rücken.',
    youtubeId: '8XLxfXROrTo'
  },
  {
    id: 'ex_g2',
    zone: 'arms',
    mode: 'gym',
    name: 'Trizeps-Extension / Pushdown',
    equip: 'Gym / Kabelturm',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Ellbogen stabil halten und am Endpunkt bewusst anspannen.',
    youtubeId: 'MUj4O7wTXsM'
  },
  {
    id: 'ex_s1',
    zone: 'shoulders',
    mode: 'home',
    name: 'Kurzhantel Schulterdrücken',
    equip: '2 Kurzhanteln',
    sets: '3 × 10',
    restSec: 60,
    cue: 'Core fest anspannen, Handgelenke über den Ellbogen halten & sauber drücken.',
    youtubeId: '0JfYxMRsUCQ'
  },
  {
    id: 'ex_s2',
    zone: 'shoulders',
    mode: 'gym',
    name: 'Schulterdrücken im Gym',
    equip: 'Gym',
    sets: '3 × 10–12',
    restSec: 60,
    cue: 'Kontrolliert absenken, Schultern tief lassen.',
    youtubeId: '0JfYxMRsUCQ'
  },
  {
    id: 'ex_b1',
    zone: 'chest',
    mode: 'home',
    name: 'Kurzhantel Press (Brust & Trizeps)',
    equip: '2 Kurzhanteln',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Schulterblätter zusammen, sauber drücken – schont die Schultern.',
    youtubeId: '0JfYxMRsUCQ'
  },
  {
    id: 'ex_b2',
    zone: 'chest',
    mode: 'gym',
    name: 'Brustpresse / Schrägbank',
    equip: 'Gym',
    sets: '3 × 10',
    restSec: 75,
    cue: 'Langsam absenken, explosiv drücken.',
    youtubeId: '0JfYxMRsUCQ'
  },
  {
    id: 'ex_c1',
    zone: 'core',
    mode: 'home',
    name: 'Dead-Bug (Tiefer Bauch & Core)',
    equip: 'Matte / Boden',
    sets: '3 × 12 pro Seite',
    restSec: 40,
    cue: 'Unterer Rücken bleibt aktiv flach am Boden – perfekt für einen flachen, starken Bauch.',
    youtubeId: 'EcxR31tAC0E'
  },
  {
    id: 'ex_c2',
    zone: 'core',
    mode: 'gym',
    name: 'Core-Kontrolle & Dead-Bug',
    equip: 'Gym Matte',
    sets: '3 × 15',
    restSec: 45,
    cue: 'Langsam und kontrolliert ohne Schwung arbeiten.',
    youtubeId: 'EcxR31tAC0E'
  },
  {
    id: 'ex_l1',
    zone: 'legs',
    mode: 'home',
    name: 'Kurzhantel Goblet Squats',
    equip: '1 Kurzhantel',
    sets: '3 × 12',
    restSec: 60,
    cue: 'Hantel eng vor der Brust halten, Fersen am Boden, Knie leicht nach aussen.',
    youtubeId: 'Elx2y-Qb1nM'
  },
  {
    id: 'ex_l2',
    zone: 'legs',
    mode: 'gym',
    name: 'Goblet Squats / Beinpresse',
    equip: 'Gym',
    sets: '3 × 12',
    restSec: 75,
    cue: 'Stabile Mitte, kontrolliert bis parallel absenken.',
    youtubeId: 'Elx2y-Qb1nM'
  }
];

export const DEFAULT_RUN_HISTORY: RunRecord[] = [
  { id: 'run1', date: '08.12', distKm: 5.4, durationSec: 1717, paceSecPerKm: 318, speedKmh: 11.3, coords: [] },
  { id: 'run2', date: '04.12', distKm: 5.1, durationSec: 1678, paceSecPerKm: 329, speedKmh: 10.9, coords: [] },
  { id: 'run3', date: '01.12', distKm: 4.6, durationSec: 1568, paceSecPerKm: 341, speedKmh: 10.5, coords: [] }
];

export const DEFAULT_SHOP_ITEMS: Record<StoreId, ShopItem[]> = {
  migros: [
    { id: 'm1', name: 'Magerquark / Skyr', icon: './assets/icons/skyr.png', category: 'kühlregal', done: false },
    { id: 'm2', name: 'Pouletbrüstli', icon: './assets/icons/chicken.png', category: 'kühlregal', done: false },
    { id: 'm3', name: 'Rüebli', icon: './assets/icons/carrot.png', category: 'gemüse', done: false },
    { id: 'm4', name: 'Tomaten', icon: './assets/icons/tomato.png', category: 'gemüse', done: false },
    { id: 'm5', name: 'TK-Beeren Mix', icon: './assets/icons/berries.png', category: 'tiefkühler', done: true },
    { id: 'm6', name: 'Kartoffeln / Süsskartoffel', icon: './assets/icons/fries.png', category: 'tiefkühler', done: false }
  ],
  coop: [
    { id: 'c1', name: 'Grosse Vollkorn-Wraps', icon: './assets/icons/flatbread.png', category: 'bäckerei', done: false },
    { id: 'c2', name: 'Vollkorn-Buns & Rindshack', icon: './assets/icons/burger.png', category: 'bäckerei', done: false }
  ]
};
