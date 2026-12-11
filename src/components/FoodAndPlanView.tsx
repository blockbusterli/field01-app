import React, { useMemo, useState } from 'react';
import {
  CalendarDayEntry,
  MealSlot,
  PANTRY_STAPLES,
  RECIPES,
  Recipe,
  RecipeCategory,
  StoreId
} from '../data/appData';

interface Props {
  calendarEntries: Record<string, CalendarDayEntry>;
  onSaveCalendarDay: (entry: CalendarDayEntry) => void;
  onAddRecipeToShop: (recipe: Recipe) => void;
  onLogMealToday: (kcal: number, protein: number, isDoner?: boolean) => void;
}

const WEEKDAY_SHORT = ['so', 'mo', 'di', 'mi', 'do', 'fr', 'sa'];
const MONTHS_DE = ['jan', 'feb', 'mär', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dez'];

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getTrainingBadge(dayOfWeek: number): { label: string; isGym: boolean; isWeekend: boolean } {
  if (dayOfWeek === 3) return { label: 'gym 18:30', isGym: true, isWeekend: false };
  if (dayOfWeek === 5) return { label: 'gym 07:00', isGym: true, isWeekend: false };
  if (dayOfWeek === 1 || dayOfWeek === 4) return { label: 'joggen', isGym: false, isWeekend: false };
  if (dayOfWeek === 6 || dayOfWeek === 0) return { label: 'cheat day · frei', isGym: false, isWeekend: true };
  return { label: 'ruhetag', isGym: false, isWeekend: false };
}

function makeRecipeSlot(recipeId: string, tag: string): MealSlot {
  const r = RECIPES.find((x) => x.id === recipeId) || RECIPES[0];
  return { meal: r.title, kcal: r.kcal, protein: r.protein, tag, recipeId: r.id };
}

function getDefaultDayEntry(dayOfWeek: number, dateKey: string): CalendarDayEntry {
  // Saturday (6) & Sunday (0) = Cheat Days / Free (no mandatory cooking!)
  if (dayOfWeek === 6 || dayOfWeek === 0) {
    return {
      dateKey,
      lunch: {
        meal: 'Cheat Day · Frei / Auswärts',
        kcal: 0,
        protein: 0,
        tag: 'kein kochzwang',
        isCheatDay: true
      },
      dinner: {
        meal: dayOfWeek === 6 ? 'Genuss-Abend (z.B. Döner / Wein)' : 'Cheat Day · Frei nach Lust',
        kcal: 0,
        protein: 0,
        tag: 'wochenende',
        isCheatDay: true
      }
    };
  }

  const weekdayDefaults: Record<number, { lunch: [string, string]; dinner: [string, string] }> = {
    1: { lunch: ['cc09', 'kalt / büro'], dinner: ['cc14', 'one-pan 10m'] },
    2: { lunch: ['q04', '5 min'], dinner: ['cc01', 'airfryer'] },
    3: { lunch: ['q05', '5 min'], dinner: ['r_doner', 'nach gym 18:30'] },
    4: { lunch: ['cc10', 'kalt / büro'], dinner: ['q01', 'airfryer 10m'] },
    5: { lunch: ['cc02', 'gym tag'], dinner: ['q02', '8 min pfanne'] }
  };

  const pick = weekdayDefaults[dayOfWeek] || weekdayDefaults[1];
  return {
    dateKey,
    lunch: makeRecipeSlot(pick.lunch[0], pick.lunch[1]),
    dinner: makeRecipeSlot(pick.dinner[0], pick.dinner[1])
  };
}

export const FoodAndPlanView: React.FC<Props> = ({
  calendarEntries,
  onSaveCalendarDay,
  onAddRecipeToShop,
  onLogMealToday
}) => {
  const [subTab, setSubTab] = useState<'plan' | 'rezepte'>('plan');
  const [weekOffset, setWeekOffset] = useState<number>(0);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() => toDateKey(new Date()));
  const [catFilter, setCatFilter] = useState<'all' | RecipeCategory>('all');
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [editTarget, setEditTarget] = useState<{ slot: 'lunch' | 'dinner'; mode: 'recipe' | 'out' } | null>(null);
  const [outPlace, setOutPlace] = useState('');
  const [outKcal, setOutKcal] = useState('720');
  const [outProt, setOutProt] = useState('34');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const weekDays = useMemo(() => {
    const today = new Date();
    const dow = today.getDay();
    const diffToMon = (dow === 0 ? -6 : 1 - dow) + weekOffset * 7;
    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + diffToMon);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      return {
        date: d,
        dateKey: toDateKey(d),
        dayNum: d.getDate(),
        dayLabel: WEEKDAY_SHORT[d.getDay()],
        monthLabel: MONTHS_DE[d.getMonth()],
        dow: d.getDay()
      };
    });
  }, [weekOffset]);

  const todayKey = toDateKey(new Date());
  const selectedDayObj =
    weekDays.find((w) => w.dateKey === selectedDateKey) ||
    (() => {
      const [y, m, d] = selectedDateKey.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      return {
        date: dt,
        dateKey: selectedDateKey,
        dayNum: dt.getDate(),
        dayLabel: WEEKDAY_SHORT[dt.getDay()],
        monthLabel: MONTHS_DE[dt.getMonth()],
        dow: dt.getDay()
      };
    })();

  const selectedEntry: CalendarDayEntry =
    calendarEntries[selectedDayObj.dateKey] || getDefaultDayEntry(selectedDayObj.dow, selectedDayObj.dateKey);
  const selectedTraining = getTrainingBadge(selectedDayObj.dow);

  const visibleRecipes = catFilter === 'all' ? RECIPES : RECIPES.filter((r) => r.category === catFilter);
  const storeBadge = (s: StoreId) => (s === 'coop' ? 'Coop' : 'Migros');

  const updateSlot = (slotKey: 'lunch' | 'dinner', newSlot: MealSlot) => {
    onSaveCalendarDay({
      ...selectedEntry,
      [slotKey]: newSlot
    });
  };

  const handleSaveEatingOut = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    const title = outPlace.trim() || 'Auswärts gegessen';
    const kcal = parseInt(outKcal, 10) || 700;
    const protein = parseInt(outProt, 10) || 32;
    updateSlot(editTarget.slot, {
      meal: title,
      kcal,
      protein,
      tag: 'auswärts',
      isEatingOut: true
    });
    if (selectedDayObj.dateKey === todayKey) {
      onLogMealToday(kcal, protein, title.toLowerCase().includes('döner'));
    }
    setOutPlace('');
    setEditTarget(null);
    showToast(`„${title}“ eingetragen`);
  };

  const renderSlotCard = (slotKey: 'lunch' | 'dinner', label: string, slot: MealSlot) => (
    <div className={`py-4 space-y-2.5 transition ${slot.isAway ? 'opacity-65' : ''}`}>
      <div className="flex items-center justify-between font-mono text-[11px] lowercase">
        <span className="text-[#7cb3e0]">{label}</span>
        <span className={slot.isCheatDay ? 'text-[#d1973b]' : slot.isAway ? 'text-[#7c8ca3]' : 'text-[#7c8ca3]'}>
          {slot.isAway
            ? 'nicht zuhause'
            : slot.isCheatDay
            ? 'cheat day'
            : `${slot.kcal} kcal · ${slot.protein}g P`}
        </span>
      </div>
      <div className={`text-base font-medium ${slot.isAway ? 'text-[#9eb0c7]' : 'text-white'}`}>{slot.meal}</div>
      <div className="flex gap-1.5 font-mono text-[11px] lowercase pt-0.5">
        <button
          onClick={() => setEditTarget({ slot: slotKey, mode: 'recipe' })}
          className="flex-1 py-2 rounded-xl border border-white/15 text-white hover:border-[#d1973b] transition"
        >
          menü ↻
        </button>
        <button
          onClick={() => setEditTarget({ slot: slotKey, mode: 'out' })}
          className="flex-1 py-2 rounded-xl bg-[#d1973b]/15 border border-[#d1973b]/50 text-[#d1973b] hover:bg-[#d1973b]/25 transition"
        >
          + auswärts
        </button>
        <button
          onClick={() => {
            if (slot.isAway) {
              const fallback = getDefaultDayEntry(selectedDayObj.dow, selectedDayObj.dateKey)[slotKey];
              updateSlot(slotKey, fallback);
              showToast(`${label === 'mittag' ? 'Mittag' : 'Abend'} wieder aktiv`);
            } else {
              updateSlot(slotKey, {
                meal: 'Nicht zuhause / Unterwegs',
                kcal: 0,
                protein: 0,
                tag: 'abwesend',
                isAway: true
              });
              showToast(`${label === 'mittag' ? 'Mittag' : 'Abend'} als „nicht da“ markiert`);
            }
          }}
          className={`px-3 py-2 rounded-xl border transition ${
            slot.isAway
              ? 'border-[#7cb3e0]/60 text-[#7cb3e0] bg-[#7cb3e0]/10'
              : 'border-white/10 text-[#7c8ca3] hover:text-white'
          }`}
        >
          {slot.isAway ? 'wieder da' : 'nicht da'}
        </button>
        {slot.recipeId && !slot.isAway && (
          <button
            onClick={() => {
              const r = RECIPES.find((x) => x.id === slot.recipeId);
              if (r) setActiveRecipe(r);
            }}
            className="px-2.5 py-2 rounded-xl border border-white/10 text-[#7cb3e0] hover:text-white transition"
          >
            rezept
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {toast && (
        <div className="px-3.5 py-2 rounded-xl bg-[#d1973b] text-[#0b1320] font-mono text-xs font-semibold text-center">
          {toast}
        </div>
      )}

      {/* Sub-navigation */}
      <div className="grid grid-cols-2 gap-2 font-mono text-xs lowercase">
        <button
          onClick={() => setSubTab('plan')}
          className={`py-2 rounded-xl transition ${
            subTab === 'plan' ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
          }`}
        >
          kalender-plan
        </button>
        <button
          onClick={() => setSubTab('rezepte')}
          className={`py-2 rounded-xl transition ${
            subTab === 'rezepte' ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
          }`}
        >
          menüs ({RECIPES.length})
        </button>
      </div>

      {subTab === 'plan' ? (
        <div className="space-y-4">
          {/* Interactive Week Calendar Strip */}
          <div className="te-oled rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs lowercase">
              <button
                onClick={() => setWeekOffset((w) => w - 1)}
                className="px-2 py-1 rounded-lg border border-white/10 text-[#7c8ca3] hover:text-white"
              >
                ‹ woche
              </button>
              <span className="text-white">
                {weekDays[0].dayNum}. {weekDays[0].monthLabel} – {weekDays[6].dayNum}. {weekDays[6].monthLabel}
              </span>
              <button
                onClick={() => setWeekOffset((w) => w + 1)}
                className="px-2 py-1 rounded-lg border border-white/10 text-[#7c8ca3] hover:text-white"
              >
                woche ›
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1.5 font-mono">
              {weekDays.map((w) => {
                const isSelected = w.dateKey === selectedDateKey;
                const isToday = w.dateKey === todayKey;
                const tr = getTrainingBadge(w.dow);
                return (
                  <button
                    key={w.dateKey}
                    onClick={() => setSelectedDateKey(w.dateKey)}
                    className={`py-2 rounded-xl flex flex-col items-center gap-1 transition ${
                      isSelected
                        ? 'bg-[#d1973b] text-[#0b1320] font-semibold'
                        : isToday
                        ? 'bg-[#17263d] text-white border border-[#7cb3e0]/50'
                        : tr.isWeekend
                        ? 'bg-[#0e1726]/70 text-[#d1973b]'
                        : 'bg-[#0e1726] text-[#9eb0c7] hover:text-white'
                    }`}
                  >
                    <span className="text-[10px] lowercase">{w.dayLabel}</span>
                    <span className="text-xs tabular-nums">{w.dayNum}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        tr.isGym
                          ? isSelected
                            ? 'bg-[#0b1320]'
                            : 'bg-[#d1973b]'
                          : tr.isWeekend
                          ? isSelected
                            ? 'bg-[#0b1320]'
                            : 'bg-[#d1973b]/50'
                          : 'bg-[#7cb3e0]/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Date: Flat Swiss Hairline Sections (No Box-in-Box!) */}
          <div className="divide-y divide-white/10 border-y border-white/10">
            <div className="py-3 flex items-center justify-between font-mono text-xs lowercase">
              <span className="text-white">
                {selectedDayObj.dayLabel}, {selectedDayObj.dayNum}. {selectedDayObj.monthLabel}
                {selectedDayObj.dateKey === todayKey ? ' (heute)' : ''}
              </span>
              <span className={selectedTraining.isGym || selectedTraining.isWeekend ? 'text-[#d1973b]' : 'text-[#7cb3e0]'}>
                ● {selectedTraining.label}
              </span>
            </div>

            {renderSlotCard('lunch', 'mittag', selectedEntry.lunch)}
            {renderSlotCard('dinner', 'abend', selectedEntry.dinner)}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar font-mono text-xs lowercase">
            {(
              [
                ['all', `alle (${RECIPES.length})`],
                ['wraps', 'burger & wraps'],
                ['cold', '5 min / kalt'],
                ['bowls', 'bowls & airfryer'],
                ['hacks', 'bolo & hacks'],
                ['pantry', 'vorrat']
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                onClick={() => setCatFilter(k)}
                className={`px-3 py-1.5 rounded-lg shrink-0 transition ${
                  catFilter === k ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {visibleRecipes.map((r) => (
              <div
                key={r.id}
                onClick={() => setActiveRecipe(r)}
                className="te-panel rounded-2xl p-3.5 cursor-pointer hover:border-[#d1973b]/50 transition flex items-center gap-3.5"
              >
                <img src={r.icon} alt={r.title} className="w-11 h-11 object-contain shrink-0" />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-[10px] font-mono lowercase text-[#7cb3e0] truncate">{r.meta}</div>
                  <div className="text-sm font-medium text-white truncate">{r.title}</div>
                  <div className="flex items-center gap-3 text-xs font-mono text-[#7c8ca3]">
                    <span className="text-[#d1973b]">{r.protein}g P</span>
                    <span>{r.kcal} kcal</span>
                    <span>{r.time}</span>
                  </div>
                </div>
                <span className="font-mono text-sm text-[#7c8ca3]">→</span>
              </div>
            ))}
          </div>

          <div className="te-oled rounded-2xl p-4 space-y-3">
            <div className="text-xs font-mono lowercase text-[#d1973b]">immer-bereit vorrat (lange haltbar)</div>
            <div className="space-y-2">
              {PANTRY_STAPLES.map((p) => (
                <div key={p.group} className="space-y-0.5">
                  <div className="text-[11px] font-mono lowercase text-[#7cb3e0]">{p.group}</div>
                  <div className="text-xs text-[#9eb0c7] leading-relaxed">{p.items}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Pick Recipe for Mittag or Abend */}
      {editTarget?.mode === 'recipe' && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl te-panel p-5 space-y-3 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between font-mono text-xs lowercase">
              <span className="text-[#d1973b]">
                {editTarget.slot === 'lunch' ? 'mittag' : 'abend'} · {selectedDayObj.dayLabel} {selectedDayObj.dayNum}.{selectedDayObj.date.getMonth() + 1}.
              </span>
              <button onClick={() => setEditTarget(null)} className="text-[#7c8ca3] hover:text-white">schliessen</button>
            </div>
            <button
              onClick={() => {
                updateSlot(editTarget.slot, {
                  meal: 'Cheat Day · Frei / Kein Kochen',
                  kcal: 0,
                  protein: 0,
                  tag: 'frei',
                  isCheatDay: true
                });
                setEditTarget(null);
              }}
              className="w-full p-3 rounded-xl bg-[#d1973b]/15 border border-[#d1973b]/50 text-left text-xs font-mono text-[#d1973b]"
            >
              ★ als cheat day / frei markieren
            </button>
            <div className="space-y-2">
              {RECIPES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    updateSlot(editTarget.slot, {
                      meal: r.title,
                      kcal: r.kcal,
                      protein: r.protein,
                      tag: r.time,
                      recipeId: r.id
                    });
                    setEditTarget(null);
                  }}
                  className="w-full p-3 rounded-xl te-oled hover:border-[#d1973b] text-left flex items-center justify-between gap-2 transition"
                >
                  <span className="text-xs text-white truncate">{r.title}</span>
                  <span className="text-xs font-mono text-[#7cb3e0] shrink-0">{r.time}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Eating Out for Mittag or Abend */}
      {editTarget?.mode === 'out' && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-end sm:items-center justify-center p-4">
          <form onSubmit={handleSaveEatingOut} className="w-full max-w-sm rounded-3xl te-panel p-5 font-mono space-y-3.5">
            <div className="flex items-center justify-between text-xs lowercase">
              <span className="text-[#d1973b]">
                auswärts ({editTarget.slot === 'lunch' ? 'mittag' : 'abend'})
              </span>
              <button type="button" onClick={() => setEditTarget(null)} className="text-[#7c8ca3] hover:text-white">schliessen</button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                ['Döner & Pommes', '880', '34'],
                ['Restaurant / Italiener', '760', '32'],
                ['Burger auswärts', '820', '38'],
                ['Apéro & Wein', '380', '10']
              ].map(([name, k, p]) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => {
                    setOutPlace(name);
                    setOutKcal(k);
                    setOutProt(p);
                  }}
                  className="p-2.5 rounded-xl te-oled hover:border-[#d1973b] text-left text-white transition"
                >
                  {name}
                </button>
              ))}
            </div>

            <input
              value={outPlace}
              onChange={(e) => setOutPlace(e.target.value)}
              placeholder="wo / was isst du auswärts?"
              className="w-full px-3 py-2.5 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={outKcal}
                onChange={(e) => setOutKcal(e.target.value)}
                placeholder="kcal"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white focus:outline-none"
              />
              <input
                type="number"
                value={outProt}
                onChange={(e) => setOutProt(e.target.value)}
                placeholder="protein (g)"
                className="px-3 py-2 rounded-xl te-oled text-xs text-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] text-xs font-semibold lowercase"
            >
              im kalender speichern
            </button>
          </form>
        </div>
      )}

      {/* Recipe Detail Modal */}
      {activeRecipe && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl te-panel p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between font-mono text-xs lowercase">
              <span className="text-[#d1973b]">{activeRecipe.time}</span>
              <button onClick={() => setActiveRecipe(null)} className="text-[#7c8ca3] hover:text-white">schliessen</button>
            </div>

            <div className="flex items-center gap-3">
              <img src={activeRecipe.icon} alt={activeRecipe.title} className="w-14 h-14 object-contain" />
              <div>
                <h3 className="text-base font-medium text-white">{activeRecipe.title}</h3>
                <div className="text-xs font-mono text-[#7cb3e0] mt-0.5">
                  {activeRecipe.protein}g protein · ~{activeRecipe.kcal} kcal
                </div>
                <div className="text-[11px] text-[#7c8ca3] mt-0.5">{activeRecipe.settings}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl te-oled space-y-1">
              <div className="text-[10px] font-mono lowercase text-[#d1973b]">diet-hack</div>
              <p className="text-xs text-[#dce4ef] leading-relaxed">{activeRecipe.dietHack}</p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="text-xs font-mono lowercase text-[#7c8ca3]">zutaten ({activeRecipe.shopHint})</div>
              <ul className="space-y-1.5 text-xs text-[#dce4ef]">
                {activeRecipe.ingredients.map((ing) => (
                  <li key={ing.label} className="flex items-center justify-between gap-2">
                    <span>• {ing.label}</span>
                    <span className="text-[10px] font-mono text-[#7c8ca3]">{storeBadge(ing.store)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="text-xs font-mono lowercase text-[#7c8ca3]">zubereitung</div>
              <ol className="list-decimal pl-4 space-y-1.5 text-xs text-[#dce4ef] leading-relaxed">
                {activeRecipe.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs lowercase">
              <button
                onClick={() => {
                  onAddRecipeToShop(activeRecipe);
                  showToast('Zutaten auf Migros/Coop Liste gesetzt');
                  setActiveRecipe(null);
                }}
                className="py-2.5 rounded-xl border border-white/15 text-white hover:border-[#d1973b] transition"
              >
                + einkaufsliste
              </button>
              <button
                onClick={() => {
                  onLogMealToday(activeRecipe.kcal, activeRecipe.protein);
                  showToast('Heute eingetragen!');
                  setActiveRecipe(null);
                }}
                className="py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] font-semibold transition"
              >
                heute gegessen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
