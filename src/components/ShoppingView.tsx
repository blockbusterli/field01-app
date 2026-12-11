import React, { useState } from 'react';
import { GROCERY_CATALOG, ShopItem, StoreId } from '../data/appData';

interface Props {
  items: Record<StoreId, ShopItem[]>;
  onToggle: (store: StoreId, id: string) => void;
  onAddItem: (store: StoreId, name: string, icon: string, category: string) => void;
  onClearDone: (store: StoreId) => void;
}

export const ShoppingView: React.FC<Props> = ({ items, onToggle, onAddItem, onClearDone }) => {
  const [store, setStore] = useState<StoreId>('migros');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const suggestions = q
    ? GROCERY_CATALOG.filter(
        (c) => c.name.toLowerCase().includes(q) || c.aliases.some((a) => a.includes(q))
      )
    : GROCERY_CATALOG;

  const activeList = items[store];
  const openCountMigros = items.migros.filter((i) => !i.done).length;
  const openCountCoop = items.coop.filter((i) => !i.done).length;
  const doneCount = activeList.filter((i) => i.done).length;

  const handleQuickAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const match = suggestions[0];
    if (match && (match.name.toLowerCase() === q || match.aliases.includes(q))) {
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

      {/* Bring!-style Search & Swiss-German Autocomplete */}
      <form onSubmit={handleQuickAddCustom} className="space-y-2.5">
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="z.b. rüebli, tomaten, poulet, fladenbrot..."
            className="flex-1 px-3.5 py-2.5 rounded-xl te-oled text-xs text-white placeholder-[#5c6d85] focus:outline-none focus:border-[#d1973b] font-mono"
          />
          {query.trim() && (
            <button
              type="submit"
              className="px-3.5 py-2.5 rounded-xl bg-[#d1973b] text-[#0b1320] font-mono text-xs font-semibold shrink-0"
            >
              +
            </button>
          )}
        </div>

        {/* Autocomplete Chips with Real OP-1 Icons */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {suggestions.map((s) => (
            <button
              type="button"
              key={s.key}
              onClick={() => {
                onAddItem(store, s.name, s.icon, s.category);
                setQuery('');
              }}
              className="px-2.5 py-1.5 rounded-xl te-panel hover:border-[#d1973b] flex items-center gap-2 shrink-0 transition"
            >
              <img src={s.icon} alt={s.name} className="w-5 h-5 object-contain" />
              <span className="text-xs font-mono text-white">{s.name}</span>
              <span className="text-xs font-mono text-[#d1973b]">+</span>
            </button>
          ))}
        </div>
      </form>

      {/* Bring!-style Visual Tile Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {activeList.map((it) => (
          <button
            key={it.id}
            onClick={() => onToggle(store, it.id)}
            className={`rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-2 transition min-h-[104px] ${
              it.done
                ? 'te-oled opacity-40'
                : 'te-panel hover:border-[#d1973b]/60'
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
