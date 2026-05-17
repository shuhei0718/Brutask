import { useState, useRef } from 'react';
import { Priority } from '../types';

interface AddTaskFormProps {
  onAdd: (text: string, priority: Priority, category: string) => void;
}

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Rendah', color: '#6EE7B7' },
  { value: 'medium', label: 'Sedang', color: '#FFE135' },
  { value: 'high', label: 'Tinggi', color: '#FCA5A5' },
];

const CATEGORIES = ['Pekerjaan', 'Belajar', 'Pribadi', 'Kesehatan', 'Belanja', 'Desain', 'Lainnya'];

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('Pekerjaan');
  const [shake, setShake] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 300);
      inputRef.current?.focus();
      return;
    }
    onAdd(text.trim(), priority, category);
    setText('');
    setPriority('medium');
    setCategory('Pekerjaan');
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`border-4 border-black bg-white neu-shadow-lg mb-6 transition-all duration-200 ${shake ? 'shake' : ''}`}
    >
      <div className="p-4">
        {/* Input Row */}
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Tambah task baru..."
            className="flex-1 border-4 border-black px-4 py-3 text-base font-semibold placeholder:text-gray-400 outline-none focus:bg-[#FFFDE7] transition-colors bg-[#f5f0e8]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          />
          <button
            type="submit"
            className="bg-[#000] text-white border-4 border-black px-5 py-3 font-bold text-lg hover:bg-[#FFE135] hover:text-black transition-colors neu-shadow active:translate-y-0.5 active:shadow-none"
          >
            +
          </button>
        </div>

        {/* Expanded Options */}
        {isExpanded && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Priority */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2">
                Prioritas
              </label>
              <div className="flex gap-2">
                {PRIORITIES.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`flex-1 py-2 px-2 border-3 border-black text-xs font-bold transition-all ${
                      priority === p.value
                        ? 'neu-shadow-sm -translate-y-0.5'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: priority === p.value ? p.color : '#e5e0d8',
                      borderWidth: '3px',
                      borderStyle: 'solid',
                      borderColor: '#000',
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2">
                Kategori
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full border-3 border-black px-3 py-2 text-sm font-semibold bg-[#f5f0e8] outline-none cursor-pointer"
                style={{ borderWidth: '3px', borderStyle: 'solid', borderColor: '#000' }}
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      {isExpanded && (
        <div className="border-t-4 border-black bg-[#f5f0e8] px-4 py-2 flex justify-between items-center">
          <span className="text-xs font-mono text-gray-500">
            Tekan <kbd className="bg-black text-white px-1 py-0.5 text-xs rounded-sm">Enter</kbd> untuk simpan
          </span>
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="text-xs font-bold underline hover:no-underline"
          >
            Tutup
          </button>
        </div>
      )}
    </form>
  );
}
