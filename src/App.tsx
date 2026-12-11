import React, { useEffect, useState } from 'react';
import {
  CalendarDayEntry,
  DEFAULT_RUN_HISTORY,
  DEFAULT_SHOP_ITEMS,
  GROCERY_CATALOG,
  RECIPES,
  Recipe,
  RunRecord,
  ShopItem,
  StoreId
} from './data/appData';
import { RunTracker, RunningShoe } from './components/RunTracker';
import { BodyWorkoutView } from './components/BodyWorkoutView';
import { FoodAndPlanView } from './components/FoodAndPlanView';
import { ShoppingView } from './components/ShoppingView';

type MainTab = 'heute' | 'aktiv' | 'essen' | 'einkauf';

interface PersistedState {
  kcal: number;
  kcalGoal: number;
  protein: number;
  proteinGoal: number;
  steps: number;
  stepsGoal: number;
  drinksUsed: number;
  drinksMax: number;
  donerDaysLeft: number;
  calendarEntries: Record<string, CalendarDayEntry>;
  runHistory: RunRecord[];
  shoes: RunningShoe[];
  activeShoeId: string;
  shopItems: Record<StoreId, ShopItem[]>;
}

const STORAGE_KEY = 'field01_state_v4';

const DEFAULT_SHOES: RunningShoe[] = [
  { id: 'shoe_vomero', brand: 'Nike', model: 'Vomero', kmLogged: 48.5, maxKm: 600 }
];

const INITIAL_STATE: PersistedState = {
  kcal: 1420,
  kcalGoal: 2100,
  protein: 112,
  proteinGoal: 155,
  steps: 7840,
  stepsGoal: 10000,
  drinksUsed: 1,
  drinksMax: 2,
  donerDaysLeft: 6,
  calendarEntries: {},
  runHistory: DEFAULT_RUN_HISTORY,
  shoes: DEFAULT_SHOES,
  activeShoeId: 'shoe_vomero',
  shopItems: DEFAULT_SHOP_ITEMS
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    return { ...INITIAL_STATE, ...JSON.parse(raw) };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [data, setData] = useState<PersistedState>(loadState);
  const [tab, setTab] = useState<MainTab>('heute');
  const [aktivSub, setAktivSub] = useState<'run' | 'gym'>('run');
  const [outModal, setOutModal] = useState(false);
  const [garminModal, setGarminModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customKcal, setCustomKcal] = useState('');
  const [customProt, setCustomProt] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
  }, [data]);

  const logEntry = (kcal: number, protein: number, isDoner = false, isDrink = false) => {
    setData((prev) => ({
      ...prev,
      kcal: prev.kcal + kcal,
      protein: prev.protein + protein,
      drinksUsed: isDrink ? prev.drinksUsed + 1 : prev.drinksUsed,
      donerDaysLeft: isDoner ? 14 : prev.donerDaysLeft
    }));
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const k = parseInt(customKcal, 10) || 0;
    const p = parseInt(customProt, 10) || 0;
    if (k > 0 || p > 0) {
      logEntry(k, p);
      setCustomName('');
      setCustomKcal('');
      setCustomProt('');
      setOutModal(false);
    }
  };

  const handleSaveRun = (run: RunRecord, addedSteps: number, shoeId: string) => {
    setData((prev) => ({
      ...prev,
      runHistory: [run, ...prev.runHistory],
      steps: prev.steps + addedSteps,
      shoes: prev.shoes.map((s) =>
        s.id === shoeId ? { ...s, kmLogged: Number((s.kmLogged + run.distKm).toFixed(2)) } : s
      )
    }));
  };

  const handleAddShoe = (brand: string, model: string, maxKm: number, startKm: number) => {
    const newId = 'shoe_' + Date.now();
    setData((prev) => ({
      ...prev,
      shoes: [...prev.shoes, { id: newId, brand, model, kmLogged: startKm, maxKm }],
      activeShoeId: newId
    }));
  };

  const handleSaveCalendarDay = (entry: CalendarDayEntry) => {
    setData((prev) => ({
      ...prev,
      calendarEntries: {
        ...prev.calendarEntries,
        [entry.dateKey]: entry
      }
    }));
  };

  const handleToggleShop = (store: StoreId, id: string) => {
    setData((prev) => ({
      ...prev,
      shopItems: {
        ...prev.shopItems,
        [store]: prev.shopItems[store].map((it) => (it.id === id ? { ...it, done: !it.done } : it))
      }
    }));
  };

  const handleAddShopItem = (store: StoreId, name: string, icon: string, category: string) => {
    setData((prev) => {
      const exists = prev.shopItems[store].some((x) => x.name.toLowerCase() === name.toLowerCase() && !x.done);
      if (exists) return prev;
      return {
        ...prev,
        shopItems: {
          ...prev.shopItems,
          [store]: [{ id: 's_' + Date.now() + Math.random(), name, icon, category, done: false }, ...prev.shopItems[store]]
        }
      };
    });
  };

  const handleClearDoneShop = (store: StoreId) => {
    setData((prev) => ({
      ...prev,
      shopItems: {
        ...prev.shopItems,
        [store]: prev.shopItems[store].filter((i) => !i.done)
      }
    }));
  };

  const handleAddRecipeToShop = (recipe: Recipe) => {
    recipe.ingredients.forEach((ing) => {
      const cat = GROCERY_CATALOG.find((c) => c.key === ing.catalogKey);
      if (cat) {
        handleAddShopItem(ing.store, cat.name, cat.icon, cat.category);
      } else {
        handleAddShopItem(ing.store, ing.label.split('(')[0].trim(), recipe.icon, 'rezept');
      }
    });
  };

  const kcalLeft = Math.max(0, data.kcalGoal - data.kcal);
  const kcalPct = Math.min(1, data.kcal / data.kcalGoal);
  const protPct = Math.min(1, data.protein / data.proteinGoal);
  const rOuter = 74;
  const cOuter = 2 * Math.PI * rOuter;
  const rInner = 60;
  const cInner = 2 * Math.PI * rInner;

  const titles: Record<MainTab, string> = {
    heute: 'heute',
    aktiv: 'run & gym',
    essen: 'kalender & menüs',
    einkauf: 'einkauf'
  };

  // Context-aware home intelligence (day & time)
  const now = new Date();
  const dow = now.getDay(); // 0=So, 3=Mi, 5=Fr, 6=Sa
  const hour = now.getHours();
  const isWeekend = dow === 0 || dow === 6;

  const contextBanner = (() => {
    if (isWeekend) {
      return {
        label: 'wochenende · cheat day',
        title: 'Kein Kochzwang heute — geniess dein Wochenende',
        sub: 'Fokus auf Schritte, lockeres Joggen & 80/20 Genuss',
        cta: 'run öffnen →',
        action: () => { setAktivSub('run'); setTab('aktiv'); }
      };
    }
    if (dow === 3 && hour >= 15) {
      return {
        label: 'mittwoch · 18:30 gym',
        title: 'Heute Abend: Oberarme & Core im Gym',
        sub: 'Danach wartet dein 15-Min Homemade Döner (48g P)',
        cta: 'übungen →',
        action: () => { setAktivSub('gym'); setTab('aktiv'); }
      };
    }
    if (dow === 5 && hour < 10) {
      return {
        label: 'freitag · 07:00 gym',
        title: 'Pre-Workout: 3-Min Power-Shake aus dem Mixer',
        sub: 'Leichte Energie fürs Morgentraining · 36g Protein',
        cta: 'rezept →',
        action: () => setTab('essen')
      };
    }
    if (dow === 1 || dow === 4) {
      return {
        label: 'lauf-tag · nike vomero',
        title: 'Bereit für deinen Run auf OpenStreetMap?',
        sub: 'Ein Tipp auf „run starten“ genügt · Auto-GPS',
        cta: 'run →',
        action: () => { setAktivSub('run'); setTab('aktiv'); }
      };
    }
    return {
      label: 'heute im fokus',
      title: 'Weniger Bauch · Stärkere Oberarme',
      sub: '24 schnelle Menüs & Kurzhantel-Übungen bereit',
      cta: 'kalender →',
      action: () => setTab('essen')
    };
  })();

  return (
    <div className="min-h-screen bg-[#0b1320] text-[#edf1f7] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-[#0b1320] sm:border-x sm:border-white/10">
        {/* Top Bar */}
        <header className="safe-top px-5 pb-3 pt-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-30 bg-[#0b1320]/95 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#d1973b]" />
            <span className="text-sm font-mono lowercase tracking-wide text-white">{titles[tab]}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs lowercase">
            <button
              onClick={() => setGarminModal(true)}
              className="px-2.5 py-1.5 rounded-lg border border-white/10 text-[#7c8ca3] hover:text-white transition"
            >
              255s
            </button>
            <button
              onClick={() => setOutModal(true)}
              className="px-3 py-1.5 rounded-lg bg-[#d1973b] text-[#0b1320] font-semibold transition"
            >
              + eintrag
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 px-5 py-5 pb-28 space-y-5">
          {tab === 'heute' && (
            <>
              {/* Context-Aware Smart Banner */}
              <button
                onClick={contextBanner.action}
                className="w-full te-panel rounded-2xl p-4 text-left hover:border-[#d1973b]/50 transition flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[11px] font-mono lowercase text-[#d1973b]">{contextBanner.label}</div>
                  <div className="text-sm font-medium text-white leading-snug">{contextBanner.title}</div>
                  <div className="text-xs text-[#7c8ca3] truncate">{contextBanner.sub}</div>
                </div>
                <span className="font-mono text-xs text-[#7cb3e0] shrink-0">{contextBanner.cta}</span>
              </button>

              {/* Circular Calorie & Protein Ring (OLED Display) */}
              <section className="te-oled rounded-3xl p-6 flex flex-col items-center space-y-5">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg viewBox="0 0 180 180" className="w-full h-full">
                    <circle cx="90" cy="90" r={rOuter} fill="none" stroke="#162336" strokeWidth="7" />
                    <circle
                      cx="90"
                      cy="90"
                      r={rOuter}
                      fill="none"
                      stroke={isWeekend ? '#7cb3e0' : '#d1973b'}
                      strokeWidth="7"
                      strokeDasharray={`${(cOuter * kcalPct).toFixed(1)} ${cOuter.toFixed(1)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 90 90)"
                      className="ring-smooth"
                    />
                    <circle cx="90" cy="90" r={rInner} fill="none" stroke="#131f30" strokeWidth="4" />
                    <circle
                      cx="90"
                      cy="90"
                      r={rInner}
                      fill="none"
                      stroke="#7cb3e0"
                      strokeWidth="4"
                      strokeDasharray={`${(cInner * protPct).toFixed(1)} ${cInner.toFixed(1)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 90 90)"
                      className="ring-smooth"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center font-mono text-center">
                    <span className="text-[11px] lowercase text-[#7c8ca3]">{isWeekend ? 'cheat day' : 'übrig'}</span>
                    <span className="text-3xl font-light text-white tabular-nums leading-tight">
                      {isWeekend ? 'frei' : kcalLeft}
                    </span>
                    <span className="text-[11px] lowercase text-[#d1973b]">{isWeekend ? '80/20' : 'kcal'}</span>
                  </div>
                </div>

                <div className="w-full grid grid-cols-3 gap-2 text-center font-mono text-xs pt-3 border-t border-white/10">
                  <div>
                    <div className="text-[10px] lowercase text-[#7c8ca3]">gegessen</div>
                    <div className="text-white tabular-nums mt-0.5">{data.kcal}</div>
                  </div>
                  <div>
                    <div className="text-[10px] lowercase text-[#7cb3e0]">protein</div>
                    <div className="text-white tabular-nums mt-0.5">{data.protein}/{data.proteinGoal}g</div>
                  </div>
                  <button
                    onClick={() => setData((p) => ({ ...p, steps: p.steps + 500 }))}
                    title="+500 Schritte testen"
                    className="hover:opacity-80 transition"
                  >
                    <div className="text-[10px] lowercase text-[#d1973b]">schritte</div>
                    <div className="text-white tabular-nums mt-0.5">{data.steps.toLocaleString('de-CH')}</div>
                  </button>
                </div>
              </section>

              {/* Flat Swiss Hairline Status Strip */}
              <section className="divide-y divide-white/10 border-y border-white/10 font-mono">
                <button
                  onClick={() => {
                    setAktivSub('gym');
                    setTab('aktiv');
                  }}
                  className="w-full py-3.5 flex items-center justify-between text-left hover:opacity-80 transition"
                >
                  <div>
                    <div className="text-[11px] lowercase text-[#7cb3e0]">nächstes gym</div>
                    <div className="text-sm text-white mt-0.5">mi 18:30 · fr 07:00</div>
                  </div>
                  <span className="text-xs text-[#7c8ca3]">oberarme &amp; core →</span>
                </button>
                <button
                  onClick={() => setOutModal(true)}
                  className="w-full py-3.5 flex items-center justify-between text-left hover:opacity-80 transition"
                >
                  <div>
                    <div className="text-[11px] lowercase text-[#d1973b]">genuss 80/20</div>
                    <div className="text-sm text-white mt-0.5">döner in {data.donerDaysLeft} tagen</div>
                  </div>
                  <span className="text-xs text-[#7c8ca3]">wein/bier {data.drinksUsed}/{data.drinksMax} →</span>
                </button>
                <button
                  onClick={() => setTab('essen')}
                  className="w-full py-3.5 flex items-center justify-between text-left hover:opacity-80 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={RECIPES[0].icon} alt="" className="w-8 h-8 object-contain shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] lowercase text-[#7c8ca3]">24 menüs bereit</div>
                      <div className="text-sm text-white truncate">{RECIPES[0].title}</div>
                    </div>
                  </div>
                  <span className="text-xs text-[#d1973b] shrink-0">plan →</span>
                </button>
              </section>
            </>
          )}

          {tab === 'aktiv' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 font-mono text-xs lowercase">
                <button
                  onClick={() => setAktivSub('run')}
                  className={`py-2 rounded-xl transition ${
                    aktivSub === 'run'
                      ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                      : 'border border-white/10 text-[#7c8ca3]'
                  }`}
                >
                  run (osm)
                </button>
                <button
                  onClick={() => setAktivSub('gym')}
                  className={`py-2 rounded-xl transition ${
                    aktivSub === 'gym'
                      ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                      : 'border border-white/10 text-[#7c8ca3]'
                  }`}
                >
                  body &amp; videos
                </button>
              </div>
              {aktivSub === 'run' ? (
                <RunTracker
                  history={data.runHistory}
                  shoes={data.shoes}
                  activeShoeId={data.activeShoeId}
                  onSelectShoe={(id) => setData((p) => ({ ...p, activeShoeId: id }))}
                  onAddShoe={handleAddShoe}
                  onSaveRun={handleSaveRun}
                />
              ) : (
                <BodyWorkoutView />
              )}
            </div>
          )}

          {tab === 'essen' && (
            <FoodAndPlanView
              calendarEntries={data.calendarEntries}
              onSaveCalendarDay={handleSaveCalendarDay}
              onAddRecipeToShop={handleAddRecipeToShop}
              onLogMealToday={(k, p, isDoner) => logEntry(k, p, isDoner)}
            />
          )}

          {tab === 'einkauf' && (
            <ShoppingView
              items={data.shopItems}
              onToggle={handleToggleShop}
              onAddItem={handleAddShopItem}
              onClearDone={handleClearDoneShop}
            />
          )}
        </main>

        {/* Bottom 4-Tab Nav */}
        <nav className="safe-bottom fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#070b12]/95 backdrop-blur border-t border-white/10 px-4 pt-2.5 pb-3 grid grid-cols-4 gap-1 font-mono text-xs lowercase z-30">
          {(
            [
              ['heute', 'heute'],
              ['aktiv', 'run & gym'],
              ['essen', 'essen'],
              ['einkauf', 'einkauf']
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`py-2 rounded-xl transition ${
                tab === k ? 'bg-[#d1973b]/15 text-[#d1973b] font-semibold' : 'text-[#7c8ca3] hover:text-white'
              }`}
            >
              {lbl}
            </button>
          ))}
        </nav>
      </div>

      {/* Quick Entry Modal */}
      {outModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl te-panel p-5 font-mono space-y-4">
            <div className="flex items-center justify-between text-xs lowercase">
              <span className="text-[#d1973b]">schnell eintragen</span>
              <button onClick={() => setOutModal(false)} className="text-[#7c8ca3] hover:text-white">schliessen</button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                onClick={() => { logEntry(880, 34, true, false); setOutModal(false); }}
                className="p-3.5 rounded-xl te-oled text-left hover:border-[#d1973b] transition"
              >
                <div className="text-white font-semibold">döner &amp; pommes</div>
                <div className="text-[#7c8ca3] mt-1">~880 kcal · 34g P</div>
              </button>
              <button
                onClick={() => { logEntry(125, 0, false, true); setOutModal(false); }}
                className="p-3.5 rounded-xl te-oled text-left hover:border-[#d1973b] transition"
              >
                <div className="text-white font-semibold">glas wein</div>
                <div className="text-[#7c8ca3] mt-1">~125 kcal · genuss</div>
              </button>
              <button
                onClick={() => { logEntry(145, 1, false, true); setOutModal(false); }}
                className="p-3.5 rounded-xl te-oled text-left hover:border-[#d1973b] transition"
              >
                <div className="text-white font-semibold">bier (3.3 dl)</div>
                <div className="text-[#7c8ca3] mt-1">~145 kcal · genuss</div>
              </button>
              <button
                onClick={() => { logEntry(650, 38, false, false); setOutModal(false); }}
                className="p-3.5 rounded-xl te-oled text-left hover:border-[#d1973b] transition"
              >
                <div className="text-white font-semibold">auswärts menü</div>
                <div className="text-[#7c8ca3] mt-1">~650 kcal · 38g P</div>
              </button>
            </div>

            <form onSubmit={handleCustomSubmit} className="pt-3 border-t border-white/10 space-y-2">
              <div className="text-[11px] lowercase text-[#7c8ca3]">eigener eintrag</div>
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="was gegessen? (optional)"
                className="w-full px-3 py-2 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={customKcal}
                  onChange={(e) => setCustomKcal(e.target.value)}
                  placeholder="kcal"
                  className="px-3 py-2 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
                />
                <input
                  type="number"
                  value={customProt}
                  onChange={(e) => setCustomProt(e.target.value)}
                  placeholder="protein (g)"
                  className="px-3 py-2 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] text-xs font-semibold lowercase"
              >
                speichern
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Garmin 255S Modal */}
      {garminModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xs rounded-3xl te-panel p-6 font-mono space-y-4 text-center">
            <div className="flex items-center justify-between text-xs lowercase">
              <span className="text-[#d1973b]">garmin 255s</span>
              <button onClick={() => setGarminModal(false)} className="text-[#7c8ca3] hover:text-white">✕</button>
            </div>
            <div className="w-52 h-52 mx-auto rounded-full flex flex-col items-center justify-center relative bg-[#070b12] border-[6px] border-[#1c2c45]">
              <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full">
                <circle cx="60" cy="60" r="52" fill="none" stroke="#1a2940" strokeWidth="3" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#d1973b"
                  strokeWidth="3"
                  strokeDasharray={`${Math.round(327 * protPct)} 327`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="z-10 space-y-1">
                <div className="text-[10px] text-[#7cb3e0]">mi · gym 18:30</div>
                <div className="text-4xl font-light tracking-wider text-white">18:14</div>
                <div className="text-[11px] text-[#d1973b]">{data.protein}g P · {data.steps.toLocaleString('de-CH')}</div>
              </div>
            </div>
            <div className="text-xs font-sans text-[#9eb0c7]">
              Schlichtes Connect-IQ Watchface im OB-4 Navy/Ochre-Stil · bereit für Apple Health Sync.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
