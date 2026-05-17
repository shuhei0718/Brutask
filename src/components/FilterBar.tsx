import { Filter } from '../types';

interface FilterBarProps {
  filter: Filter;
  setFilter: (f: Filter) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  categories: string[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onClearCompleted: () => void;
  completedCount: number;
}

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Selesai' },
];

export default function FilterBar({
  filter,
  setFilter,
  categoryFilter,
  setCategoryFilter,
  categories,
  searchQuery,
  setSearchQuery,
  onClearCompleted,
  completedCount,
}: FilterBarProps) {
  return (
    <div className="mb-5 space-y-3">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-black font-bold text-lg">
          ⌕
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Cari task..."
          className="w-full border-4 border-black pl-10 pr-4 py-3 font-semibold bg-white outline-none focus:bg-[#FFFDE7] transition-colors neu-shadow"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black font-bold text-xl"
          >
            ×
          </button>
        )}
      </div>

      {/* Filter Tabs + Category + Clear */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Status Filters */}
        <div className="flex border-4 border-black overflow-hidden neu-shadow">
          {FILTER_OPTIONS.map((opt, i) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-2 text-sm font-bold transition-colors ${
                i > 0 ? 'border-l-4 border-black' : ''
              } ${
                filter === opt.value
                  ? 'bg-black text-white'
                  : 'bg-white hover:bg-[#f5f0e8]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="border-4 border-black px-3 py-2 text-sm font-bold bg-white outline-none cursor-pointer neu-shadow"
        >
          {categories.map(c => (
            <option key={c} value={c}>
              {c === 'all' ? '📂 Semua Kategori' : `📁 ${c}`}
            </option>
          ))}
        </select>

        {/* Clear completed */}
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="ml-auto px-4 py-2 text-sm font-bold border-4 border-black bg-[#FCA5A5] hover:bg-[#f87171] transition-colors neu-shadow active:translate-y-0.5 active:shadow-none"
          >
            Hapus Selesai ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
