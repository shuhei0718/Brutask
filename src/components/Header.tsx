

interface HeaderProps {
  stats: {
    total: number;
    completed: number;
    active: number;
    high: number;
  };
}

export default function Header({ stats }: HeaderProps) {
  const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <header className="mb-8">
      {/* Title */}
      <div className="flex items-center gap-4 mb-6">
        <div
          className="w-14 h-14 bg-[#FFE135] border-4 border-black flex items-center justify-center text-2xl neu-shadow"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          ✓
        </div>
        <div>
          <h1
            className="text-4xl font-bold text-black leading-none tracking-tight"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            BruTask
          </h1>
          <p className="text-sm font-medium text-black/60 mt-0.5">
            Neubrutalist Task Manager
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <StatCard label="Total Task" value={stats.total} color="#FFE135" />
        <StatCard label="Selesai" value={stats.completed} color="#6EE7B7" />
        <StatCard label="Aktif" value={stats.active} color="#93C5FD" />
        <StatCard label="🔥 Prioritas Tinggi" value={stats.high} color="#FCA5A5" />
      </div>

      {/* Progress Bar */}
      <div className="border-4 border-black bg-white neu-shadow p-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-widest">Progress Hari Ini</span>
          <span className="font-mono font-bold text-sm">{progress}%</span>
        </div>
        <div className="h-5 bg-[#e5e0d8] border-2 border-black overflow-hidden">
          <div
            className="h-full bg-[#000] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div
      className="border-4 border-black p-3 neu-shadow transition-transform hover:-translate-y-0.5 cursor-default"
      style={{ backgroundColor: color }}
    >
      <div className="text-3xl font-bold font-mono leading-none">{value}</div>
      <div className="text-xs font-semibold mt-1 uppercase tracking-wide">{label}</div>
    </div>
  );
}
