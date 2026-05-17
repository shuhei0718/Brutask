import { useState } from 'react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const PRIORITY_CONFIG = {
  low: { label: 'RENDAH', color: '#6EE7B7', dot: '🟢' },
  medium: { label: 'SEDANG', color: '#FFE135', dot: '🟡' },
  high: { label: 'TINGGI', color: '#FCA5A5', dot: '🔴' },
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [isDeleting, setIsDeleting] = useState(false);

  const priorityConf = PRIORITY_CONFIG[task.priority];

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(task.id), 200);
  };

  return (
    <div
      className={`border-4 border-black bg-white neu-shadow task-enter transition-all duration-200 ${
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      } ${task.completed ? 'bg-[#f0f0f0]' : 'hover:-translate-y-0.5 hover:neu-shadow-lg'}`}
      style={
        !task.completed
          ? { borderLeftColor: priorityConf.color, borderLeftWidth: '8px' }
          : {}
      }
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id)}
            className={`w-7 h-7 flex-shrink-0 border-3 border-black flex items-center justify-center text-base font-bold transition-colors mt-0.5 ${
              task.completed
                ? 'bg-black text-white'
                : 'bg-white hover:bg-[#f5f0e8]'
            }`}
            style={{ borderWidth: '3px', borderStyle: 'solid', borderColor: '#000' }}
          >
            {task.completed && '✓'}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <form onSubmit={handleEditSubmit} className="flex gap-2">
                <input
                  autoFocus
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  className="flex-1 border-3 border-black px-3 py-1.5 text-sm font-semibold bg-[#FFFDE7] outline-none"
                  style={{ borderWidth: '3px', borderStyle: 'solid', borderColor: '#000' }}
                  onKeyDown={e => e.key === 'Escape' && setIsEditing(false)}
                />
                <button
                  type="submit"
                  className="bg-black text-white px-3 py-1.5 text-sm font-bold border-3 border-black hover:bg-[#333]"
                  style={{ borderWidth: '3px', borderStyle: 'solid', borderColor: '#000' }}
                >
                  ✓
                </button>
              </form>
            ) : (
              <p
                className={`text-base font-semibold leading-snug break-words ${
                  task.completed ? 'line-through text-gray-400' : 'text-black'
                }`}
              >
                {task.text}
              </p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {/* Priority Badge */}
              <span
                className="text-[10px] font-bold px-2 py-0.5 border-2 border-black"
                style={{ backgroundColor: task.completed ? '#e5e0d8' : priorityConf.color }}
              >
                {priorityConf.dot} {priorityConf.label}
              </span>

              {/* Category Badge */}
              <span className="text-[10px] font-bold px-2 py-0.5 border-2 border-black bg-[#93C5FD]">
                #{task.category}
              </span>

              {/* Date */}
              <span className="text-[10px] font-mono text-gray-400">
                {new Date(task.createdAt).toLocaleDateString('id-ID', {
                  day: '2-digit',
                  month: 'short',
                })}
              </span>
            </div>
          </div>

          {/* Actions */}
          {!task.completed && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-gray-400 hover:text-black transition-colors flex-shrink-0 text-lg p-1"
              title="Edit"
            >
              ✎
            </button>
          )}
          <button
            onClick={handleDelete}
            className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 text-xl font-bold p-1 leading-none"
            title="Hapus"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
