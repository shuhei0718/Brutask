import { useState, useEffect } from 'react';
import { Task, Priority, Filter } from '../types';

const STORAGE_KEY = 'brutask-tasks';

const initialTasks: Task[] = [
  {
    id: '1',
    text: 'Belajar React dan Tailwind CSS',
    completed: false,
    priority: 'high',
    category: 'Belajar',
    createdAt: new Date(),
  },
  {
    id: '2',
    text: 'Buat desain UI neubrutalism',
    completed: true,
    priority: 'medium',
    category: 'Desain',
    createdAt: new Date(),
  },
  {
    id: '3',
    text: 'Olahraga pagi 30 menit',
    completed: false,
    priority: 'low',
    category: 'Kesehatan',
    createdAt: new Date(),
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((t: Task) => ({ ...t, createdAt: new Date(t.createdAt) }));
      }
    } catch {}
    return initialTasks;
  });

  const [filter, setFilter] = useState<Filter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text: string, priority: Priority, category: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      category,
      createdAt: new Date(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
  };

  const editTask = (id: string, text: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, text } : t)));
  };

  const categories = ['all', ...Array.from(new Set(tasks.map(t => t.category)))];

  const filteredTasks = tasks.filter(task => {
    const matchFilter =
      filter === 'all' || (filter === 'active' ? !task.completed : task.completed);
    const matchCategory = categoryFilter === 'all' || task.category === categoryFilter;
    const matchSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchCategory && matchSearch;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
    high: tasks.filter(t => t.priority === 'high' && !t.completed).length,
  };

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    categories,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    editTask,
    stats,
  };
}
