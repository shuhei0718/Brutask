interface EmptyStateProps {
  filter: string;
  searchQuery: string;
}

export default function EmptyState({ filter, searchQuery }: EmptyStateProps) {
  const isSearch = searchQuery.length > 0;

  return (
    <div className="border-4 border-black bg-white neu-shadow p-10 text-center">
      <div className="text-6xl mb-4">
        {isSearch ? '🔍' : filter === 'completed' ? '🎉' : '📋'}
      </div>
      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Space Mono, monospace' }}>
        {isSearch
          ? 'Tidak ada hasil'
          : filter === 'completed'
          ? 'Belum ada yang selesai!'
          : 'Belum ada task!'}
      </h3>
      <p className="text-gray-500 font-medium text-sm">
        {isSearch
          ? `Tidak ada task yang cocok dengan "${searchQuery}"`
          : filter === 'completed'
          ? 'Selesaikan beberapa task dulu ya!'
          : 'Tambahkan task pertamamu di atas ↑'}
      </p>
    </div>
  );
}
