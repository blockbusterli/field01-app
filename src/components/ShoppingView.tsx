import React, { useMemo, useState } from 'react';
import { ShopItem, StoreId } from '../data/appData';
import { SWISS_FOOD_DATABASE } from '../data/foodDatabase';

interface Props {
  items: Record<StoreId, ShopItem[]>;
  onToggle: (store: StoreId, id: string) => void;
  onAddItem: (store: StoreId, name: string, icon: string, category: string) => void;
  onClearDone: (store: StoreId) => void;
}

const CATEGORIES = [
  'alle',
  'fleisch',
  'fisch',
  'milch & käse',
  'gemüse',
  'salate',
  'früchte',
  'pasta & brot',
  'dosen & vorrat',
  'pflanzlich',
  'saucen & gewürze'
];

export const ShoppingView: React.FC<Props> = ({ items, onToggle, onAddItem, onClearDone }) => {
  const [store, setStore] = useState<StoreId>('migros');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('alle');
  const [showCatalog, setShowCatalog] = useState(false);

  const q = query.trim().toLowerCase();

  const suggestions = useMemo(() => {
    if (q) {
      return SWISS_FOOD_DATABASE.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.aliases.some((a) => a.includes(q))
      ).slice(0, 14);
    }
    if (catFilter !== 'alle') {
      return SWISS_FOOD_DATABASE.filter((c) => c.category === catFilter);
    }
    return SWISS_FOOD_DATABASE.slice(0, 12);
  }, [q, catFilter]);

  const activeList = items[store];
  const openCountMigros = items.migros.filter((i) => !i.done).length;
  const openCountCoop = items.coop.filter((i) => !i.done).length;
  const doneCount = activeList.filter((i) => i.done).length;

  const handleQuickAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const match = suggestions[0];
    if (match) {
      onAddItem(store, match.name, match.icon, match.category);
    } else {
      onAddItem(store, query.trim(), './assets/icons/skyr.png', 'sonstiges');
    }
    setQuery('');
  };

  return (
    <div className="space-y-4">
      {/* Migros / Coop Switch */}
      <div className="grid grid-cols-2 gap-2 font-mono text-xs lowercase">
        <button
          onClick={() => setStore('migros')}
          className={`py-2.5 rounded-xl transition ${
            store === 'migros' ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
          }`}
        >
          migros ({openCountMigros})
        </button>
        <button
          onClick={() => setStore('coop')}
          className={`py-2.5 rounded-xl transition ${
            store === 'coop' ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
          }`}
        >
          coop ({openCountCoop})
        </button>
      </div>

      {/* Bring!-Style Search across 85+ Swiss Groceries */}
      <form onSubmit={handleQuickAddCustom} className="space-y-2.5">
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="suchen: hackfleisch, rüebli, mais, käse, pasta..."
            className="flex-1 px-3.5 py-2.5 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none focus:border-[#d1973b] font-mono"
          />
          {query.trim() ? (
            <button
              type="submit"
              className="px-3.5 py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] font-mono text-xs font-semibold shrink-0"
            >
              +
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCatalog((v) => !v)}
              className={`px-3 py-2.5 rounded-xl font-mono text-xs lowercase shrink-0 transition ${
                showCatalog ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/15 text-[#7cb3e0]'
              }`}
            >
              katalog
            </button>
          )}
        </div>

        {/* Live Search Suggestions */}
        {(q || showCatalog) && (
          <div className="space-y-2">
            {!q && (
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar font-mono text-[11px] lowercase">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setCatFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg shrink-0 transition ${
                      catFilter === cat ? 'bg-[#d1973b] text-[#0b1320] font-semibold' : 'border border-white/10 text-[#7c8ca3]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto no-scrollbar pr-0.5">
              {suggestions.map((s) => (
                <button
                  type="button"
                  key={s.key}
                  onClick={() => {
                    onAddItem(store, s.name, s.icon, s.category);
                    setQuery('');
                  }}
                  className="p-2.5 rounded-xl te-oled hover:border-[#d1973b] flex items-center gap-2.5 text-left transition"
                >
                  <img src={s.icon} alt={s.name} className="w-7 h-7 object-contain shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-white truncate">{s.name}</div>
                    <div className="text-[10px] font-mono text-[#7c8ca3] truncate">{s.category}</div>
                  </div>
                  <span className="text-xs font-mono text-[#d1973b]">+</span>
                </button>
              ))}
              {q && suggestions.length === 0 && (
                <button
                  type="submit"
                  className="col-span-2 p-3 rounded-xl te-oled border border-[#d1973b]/50 text-xs font-mono text-[#d1973b] text-center"
                >
                  + „{query.trim()}“ zu {store} hinzufügen
                </button>
              )}
            </div>
          </div>
        )}
      </form>

      {/* Bring!-style Active Shopping Tile Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {activeList.map((it) => (
          <button
            key={it.id}
            onClick={() => onToggle(store, it.id)}
            className={`rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-2 transition min-h-[104px] ${
              it.done ? 'te-oled opacity-40' : 'te-panel hover:border-[#d1973b]/60'
            }`}
          >
            <img src={it.icon} alt={it.name} className="w-11 h-11 object-contain" />
            <span className={`text-[11px] leading-tight text-white ${it.done ? 'line-through text-[#7c8ca3]' : ''}`}>
              {it.name}
            </span>
          </button>
        ))}
      </div>

      {doneCount > 0 && (
        <button
          onClick={() => onClearDone(store)}
          className="w-full py-2.5 rounded-xl border border-white/10 text-[#7c8ca3] hover:text-white font-mono text-xs lowercase transition"
        >
          erledigte ({doneCount}) aufräumen
        </button>
      )}
    </div>
  );
};
