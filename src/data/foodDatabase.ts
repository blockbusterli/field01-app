import { GroceryCatalogItem } from './appData';

/**
 * Complete Swiss Grocery Database (~105 everyday items for Migros & Coop)
 * Includes Hochdeutsch + Schweizerdeutsch search aliases and OP-1 graphic icons.
 */
export const SWISS_FOOD_DATABASE: GroceryCatalogItem[] = [
  // --- FLEISCH & GEFLÜGEL ---
  { key: 'hackfleisch', name: 'Hackfleisch (Rind mager)', aliases: ['hackfleisch', 'rindshack', 'rinderhack', 'hack', 'bolo', 'burger'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/minced.png' },
  { key: 'trutenhack', name: 'Trutenhackfleisch', aliases: ['trutenhack', 'truten', 'pute', 'putenhack', 'hackfleisch'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/minced.png' },
  { key: 'pouletbrust', name: 'Pouletbrüstli', aliases: ['poulet', 'pouletbrust', 'pouletbrüstli', 'hähnchen', 'geflügel', 'chicken'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/chicken.png' },
  { key: 'pouletgeschnetzeltes', name: 'Pouletgeschnetzeltes', aliases: ['pouletgeschnetzeltes', 'geschnetzeltes', 'poulet', 'döner'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/chicken.png' },
  { key: 'huftsteak', name: 'Rinds-Huftsteak', aliases: ['steak', 'huftsteak', 'rind', 'rindssteak', 'fleisch'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/steak.png' },
  { key: 'lamm', name: 'Lammhüfte', aliases: ['lamm', 'lammhüfte', 'lammspiess', 'fleisch'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/steak.png' },
  { key: 'mostbroeckli', name: 'Mostbröckli', aliases: ['mostbröckli', 'bündnerfleisch', 'trockenfleisch', 'aufschnitt'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/steak.png' },
  { key: 'cervelat', name: 'Truten-Cervelat', aliases: ['cervelat', 'wurst', 'truten-cervelat', 'geflügelwurst'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/steak.png' },
  { key: 'schinken', name: 'Schinken mager', aliases: ['schinken', 'pouletaufschnitt', 'aufschnitt'], defaultStore: 'migros', category: 'fleisch', icon: './assets/icons/steak.png' },

  // --- FISCH & MEER ---
  { key: 'lachs', name: 'Lachsfilet', aliases: ['lachs', 'lachsfilet', 'fisch', 'salmon'], defaultStore: 'migros', category: 'fisch', icon: './assets/icons/fish.png' },
  { key: 'raeucherlachs', name: 'Räucherlachs', aliases: ['räucherlachs', 'lachs', 'fisch', 'smoked salmon'], defaultStore: 'migros', category: 'fisch', icon: './assets/icons/fish.png' },
  { key: 'thunfisch_frisch', name: 'Thunfisch (frisch / Sushi)', aliases: ['thunfisch', 'tuna', 'fisch', 'poke'], defaultStore: 'coop', category: 'fisch', icon: './assets/icons/fish.png' },
  { key: 'crevetten', name: 'Crevetten / Garnelen', aliases: ['crevetten', 'garnelen', 'shrimps', 'fisch'], defaultStore: 'migros', category: 'fisch', icon: './assets/icons/fish.png' },
  { key: 'kabeljau', name: 'Kabeljau / Weissfisch', aliases: ['kabeljau', 'weissfisch', 'fisch', 'dorsch'], defaultStore: 'migros', category: 'fisch', icon: './assets/icons/fish.png' },

  // --- KÄSE, MILCH & EIER ---
  { key: 'eier', name: 'Eier (Freiland)', aliases: ['eier', 'ei', 'freilandeier', 'omelett'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/eggs.png' },
  { key: 'magerquark', name: 'Magerquark', aliases: ['magerquark', 'quark', 'protein'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/skyr.png' },
  { key: 'skyr', name: 'High-Protein Skyr', aliases: ['skyr', 'oh', 'joghurt', 'proteinjoghurt'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/skyr.png' },
  { key: 'huettenkaese', name: 'Hüttenkäse Light', aliases: ['hüttenkäse', 'cottage', 'cottage cheese', 'käse'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/creamcheese.png' },
  { key: 'frischkaese', name: 'Frischkäse Light', aliases: ['frischkäse', 'philadelphia', 'cantadou', 'streichkäse'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/creamcheese.png' },
  { key: 'griech_joghurt', name: 'Griechisches Joghurt 0%', aliases: ['joghurt', 'griechisches joghurt', 'tzatziki'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/skyr.png' },
  { key: 'mozzarella', name: 'Mozzarella Light', aliases: ['mozzarella', 'käse', 'pizza'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/cheese.png' },
  { key: 'feta', name: 'Feta Light', aliases: ['feta', 'schafskäse', 'käse', 'gyros'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/cheese.png' },
  { key: 'parmesan', name: 'Parmesan / Reibkäse', aliases: ['parmesan', 'reibkäse', 'grana', 'sbrinz', 'käse'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/cheese.png' },
  { key: 'gruyere', name: 'Gruyère / Emmentaler', aliases: ['gruyere', 'gruyère', 'emmentaler', 'appenzeller', 'käse', 'hartkäse'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/cheese.png' },
  { key: 'milch', name: 'Milch (Drink / Protein)', aliases: ['milch', 'drinkmilch', 'vollmilch', 'proteinmilch'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/skyr.png' },
  { key: 'butter', name: 'Butter / Anke', aliases: ['butter', 'anke', 'bratbutter'], defaultStore: 'migros', category: 'milch & käse', icon: './assets/icons/creamcheese.png' },

  // --- GEMÜSE ---
  { key: 'ruebli', name: 'Rüebli', aliases: ['rüebli', 'karotten', 'karotte', 'möhren', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/carrot.png' },
  { key: 'tomaten', name: 'Tomaten', aliases: ['tomaten', 'tomate', 'rispentomaten', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/tomato.png' },
  { key: 'cherrytomaten', name: 'Cherrytomaten', aliases: ['cherrytomaten', 'dattel', 'tomaten', 'snacktomaten'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/tomato.png' },
  { key: 'gurke', name: 'Gurke', aliases: ['gurke', 'salatgurke', 'nossli', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/zucchini.png' },
  { key: 'zucchetti', name: 'Zucchetti', aliases: ['zucchetti', 'zucchini', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/zucchini.png' },
  { key: 'peperoni', name: 'Peperoni', aliases: ['peperoni', 'paprika', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/pepper.png' },
  { key: 'brokkoli', name: 'Brokkoli', aliases: ['brokkoli', 'broccoli', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/broccoli.png' },
  { key: 'blumenkohl', name: 'Blumenkohl', aliases: ['blumenkohl', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/broccoli.png' },
  { key: 'champignons', name: 'Champignons / Pilze', aliases: ['champignons', 'pilze', 'schwämme', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/broccoli.png' },
  { key: 'zwiebeln', name: 'Zwiebeln (rot / gelb)', aliases: ['zwiebeln', 'zwiebel', 'rote zwiebeln', 'böle'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/pepper.png' },
  { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', aliases: ['frühlingszwiebeln', 'lauchzwiebeln', 'zwiebeln'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/zucchini.png' },
  { key: 'knoblauch', name: 'Knoblauch & Ingwer', aliases: ['knoblauch', 'knobi', 'ingwer', 'ginger'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/pepper.png' },
  { key: 'kartoffeln', name: 'Kartoffeln / Härdöpfel', aliases: ['kartoffeln', 'härdöpfel', 'festkochend', 'pommes'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/fries.png' },
  { key: 'suesskartoffeln', name: 'Süsskartoffeln (oder TK-Pommes)', aliases: ['süsskartoffel', 'süsskartoffeln', 'pommes', 'airfryer'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/fries.png' },
  { key: 'weisschabis', name: 'Weisschabis / Rotkohl', aliases: ['weisschabis', 'rotkohl', 'rotkabis', 'kabis', 'coleslaw', 'kohl'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/salad.png' },
  { key: 'sellerie', name: 'Sellerie', aliases: ['sellerie', 'stangensellerie', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/zucchini.png' },
  { key: 'aubergine', name: 'Aubergine', aliases: ['aubergine', 'gemüse'], defaultStore: 'migros', category: 'gemüse', icon: './assets/icons/zucchini.png' },

  // --- SALATE & KRÄUTER ---
  { key: 'eisbergsalat', name: 'Eisbergsalat', aliases: ['eisbergsalat', 'salat', 'kopfsalat'], defaultStore: 'migros', category: 'salate', icon: './assets/icons/salad.png' },
  { key: 'rucola', name: 'Rucola', aliases: ['rucola', 'salat', 'rauke'], defaultStore: 'migros', category: 'salate', icon: './assets/icons/salad.png' },
  { key: 'spinat', name: 'Baby-Spinat', aliases: ['spinat', 'babyspinat', 'blattspinat', 'salat'], defaultStore: 'migros', category: 'salate', icon: './assets/icons/salad.png' },
  { key: 'nuesslisalat', name: 'Nüsslisalat', aliases: ['nüsslisalat', 'feldsalat', 'salat'], defaultStore: 'migros', category: 'salate', icon: './assets/icons/salad.png' },
  { key: 'kraeuter', name: 'Frische Kräuter (Basilikum / Petersilie)', aliases: ['basilikum', 'petersilie', 'schnittlauch', 'minze', 'dill', 'kräuter', 'rosmarin', 'thymian'], defaultStore: 'migros', category: 'salate', icon: './assets/icons/salad.png' },

  // --- FRÜCHTE & BEEREN ---
  { key: 'aepfel', name: 'Äpfel (Granny Smith / Gala)', aliases: ['apfel', 'äpfel', 'granny smith', 'gala', 'früchte', 'obst'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/apple.png' },
  { key: 'bananen', name: 'Bananen', aliases: ['banane', 'bananen', 'früchte', 'obst', 'shake'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/banana.png' },
  { key: 'beeren', name: 'TK-Beeren / Blaubeeren', aliases: ['beeren', 'tk-beeren', 'blaubeeren', 'heidelbeeren', 'himbeeren', 'erdbeeren', 'früchte'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/berries.png' },
  { key: 'zitronen', name: 'Zitronen / Limetten', aliases: ['zitrone', 'zitronen', 'limette', 'limetten', 'früchte'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/apple.png' },
  { key: 'mango', name: 'Mango / Ananas', aliases: ['mango', 'ananas', 'früchte', 'obst', 'poke'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/apple.png' },
  { key: 'avocado', name: 'Avocado', aliases: ['avocado', 'guacamole', 'früchte'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/apple.png' },
  { key: 'orangen', name: 'Orangen / Trauben', aliases: ['orange', 'orangen', 'trauben', 'mandarinen', 'früchte', 'obst'], defaultStore: 'migros', category: 'früchte', icon: './assets/icons/apple.png' },

  // --- BROT, PASTA & GETREIDE ---
  { key: 'pasta', name: 'Pasta / Protein-Pasta', aliases: ['pasta', 'spaghetti', 'penne', 'teigwaren', 'nudeln', 'proteinpasta'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/pasta.png' },
  { key: 'reis', name: 'Basmati-Reis / 2-Min-Reis', aliases: ['reis', 'basmati', 'vollkornreis', '2-min-reis'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/rice.png' },
  { key: 'haferflocken', name: 'Haferflocken', aliases: ['haferflocken', 'oats', 'porridge', 'müesli'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/rice.png' },
  { key: 'fladenbrot', name: 'Grosse Vollkorn-Wraps / Fladenbrot', aliases: ['fladenbrot', 'fladenbrote', 'wrap', 'wraps', 'tortilla', 'dönerbrot', 'pita'], defaultStore: 'coop', category: 'pasta & brot', icon: './assets/icons/flatbread.png' },
  { key: 'burger_buns', name: 'Vollkorn- / Protein-Burger-Buns', aliases: ['bun', 'buns', 'burgerbrot', 'burgerbrötchen', 'burger'], defaultStore: 'coop', category: 'pasta & brot', icon: './assets/icons/burger.png' },
  { key: 'vollkornbrot', name: 'Vollkorn- / Proteinbrot', aliases: ['brot', 'vollkornbrot', 'roggenbrot', 'proteinbrot', 'toast'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/flatbread.png' },
  { key: 'cornflakes', name: 'Cornflakes (ungesüsst)', aliases: ['cornflakes', 'panade', 'crispy'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/rice.png' },
  { key: 'reiswaffeln', name: 'Reiswaffeln', aliases: ['reiswaffeln', 'maiswaffeln', 'snack'], defaultStore: 'migros', category: 'pasta & brot', icon: './assets/icons/rice.png' },

  // --- DOSEN & GLÄSER ---
  { key: 'thunfisch_dose', name: 'Thunfisch in Wasser (Dose)', aliases: ['thunfisch', 'thunfisch dose', 'tuna', 'dosen', 'vorrat'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/tunacan.png' },
  { key: 'mais', name: 'Mais (Dose)', aliases: ['mais', 'zuckermais', 'dose', 'dosen', 'vorrat'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/corncan.png' },
  { key: 'kichererbsen', name: 'Kichererbsen (Dose)', aliases: ['kichererbsen', 'dose', 'dosen', 'hülsenfrüchte', 'vorrat'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/corncan.png' },
  { key: 'bohnen', name: 'Kidney- / Weisse Bohnen (Dose)', aliases: ['bohnen', 'kidneybohnen', 'weisse bohnen', 'dose', 'dosen'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/corncan.png' },
  { key: 'tomaten_dose', name: 'Gehackte / Passierte Tomaten (Sugo)', aliases: ['gehackte tomaten', 'passierte tomaten', 'sugo', 'pelati', 'tomatensauce', 'dose'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/tomato.png' },
  { key: 'tomatenmark', name: 'Tomatenmark / Tomatenpüree', aliases: ['tomatenmark', 'tomatenpüree', 'püree'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/tomato.png' },
  { key: 'essiggurken', name: 'Essiggurken / Cornichons', aliases: ['essiggurken', 'cornichons', 'gurken', 'glas'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/zucchini.png' },
  { key: 'salsa', name: 'Tomaten-Salsa (scharf)', aliases: ['salsa', 'mexikanisch', 'dip', 'glas'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/tomato.png' },
  { key: 'oliven', name: 'Oliven', aliases: ['oliven', 'glas', 'antipasti'], defaultStore: 'migros', category: 'dosen & vorrat', icon: './assets/icons/corncan.png' },

  // --- PFLANZLICH / VEGGIE ---
  { key: 'tofu', name: 'Tofu (natur / geräuchert)', aliases: ['tofu', 'pflanzlich', 'vegan', 'veggie', 'protein'], defaultStore: 'migros', category: 'pflanzlich', icon: './assets/icons/tofu.png' },
  { key: 'rote_linsen', name: 'Rote Linsen', aliases: ['linsen', 'rote linsen', 'pflanzlich', 'veggie', 'vorrat'], defaultStore: 'migros', category: 'pflanzlich', icon: './assets/icons/tofu.png' },
  { key: 'edamame', name: 'TK-Edamame', aliases: ['edamame', 'sojabohnen', 'pflanzlich', 'tk', 'poke'], defaultStore: 'migros', category: 'pflanzlich', icon: './assets/icons/tofu.png' },
  { key: 'hafermilch', name: 'Hafermilch / Sojamilch', aliases: ['hafermilch', 'sojamilch', 'mandelmilch', 'pflanzlich'], defaultStore: 'migros', category: 'pflanzlich', icon: './assets/icons/skyr.png' },
  { key: 'hummus', name: 'Hummus / Falafel', aliases: ['hummus', 'falafel', 'pflanzlich', 'veggie'], defaultStore: 'migros', category: 'pflanzlich', icon: './assets/icons/tofu.png' },

  // --- SAUCEN, ÖLE & GEWÜRZE ---
  { key: 'olivenoel', name: 'Olivenöl / Sesamöl', aliases: ['olivenöl', 'öl', 'sesamöl', 'rapsöl'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },
  { key: 'sojasauce', name: 'Sojasauce / Austernsauce', aliases: ['sojasauce', 'soja', 'austernsauce', 'teriyaki'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },
  { key: 'senf', name: 'Senf (mild / scharf)', aliases: ['senf', 'thomy', 'sauce'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },
  { key: 'essig', name: 'Apfelessig / Balsamico', aliases: ['essig', 'apfelessig', 'balsamico', 'reisessig'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },
  { key: 'sriracha', name: 'Sriracha / Tahini', aliases: ['sriracha', 'chili', 'tahini', 'sesampaste'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },
  { key: 'gewuerze', name: 'Döner-Gewürz / Paprika / Oregano', aliases: ['gewürz', 'döner-gewürz', 'paprika', 'oregano', 'kreuzkümmel', 'curry', 'zimt', 'bouillon', 'salz', 'pfeffer'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/doner.png' },
  { key: 'honig', name: 'Honig / Süssstoff', aliases: ['honig', 'süssstoff', 'ahornsirup'], defaultStore: 'migros', category: 'saucen & gewürze', icon: './assets/icons/oil.png' },

  // --- FITNESS & GENUSS ---
  { key: 'whey', name: 'Whey Protein Pulver', aliases: ['whey', 'protein', 'proteinpulver', 'shake'], defaultStore: 'migros', category: 'fitness & genuss', icon: './assets/icons/skyr.png' },
  { key: 'wein_bier', name: 'Wein / Bier (Wochenende)', aliases: ['wein', 'rotwein', 'weisswein', 'bier', 'genuss', 'wochenende'], defaultStore: 'coop', category: 'fitness & genuss', icon: './assets/icons/oil.png' }
];
