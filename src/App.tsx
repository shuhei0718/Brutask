import Header from './components/Header';
import AddTaskForm from './components/AddTaskForm';
import FilterBar from './components/FilterBar';
import TaskItem from './components/TaskItem';
import EmptyState from './components/EmptyState';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const {
    tasks,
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
  } = useTasks();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f0e8' }}>
      {/* Decorative top border */}
      <div className="h-3 bg-black w-full" />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <Header stats={stats} />

        {/* Add Task Form */}
        <AddTaskForm onAdd={addTask} />

        {/* Filter Bar */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          categories={categories}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onClearCompleted={clearCompleted}
          completedCount={stats.completed}
        />

        {/* Task Count */}
        {tasks.length > 0 && (
          <div className="flex items-center gap-3 mb-3">
            <div className="h-0.5 flex-1 bg-black" />
            <span
              className="text-xs font-bold uppercase tracking-widest text-black"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              {tasks.length} Task
            </span>
            <div className="h-0.5 flex-1 bg-black" />
          </div>
        )}

        {/* Task List */}
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <EmptyState filter={filter} searchQuery={searchQuery} />
          ) : (
            tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t-4 border-black pt-6 text-center">
          <div
            className="inline-block bg-black text-white px-6 py-3 text-sm font-bold neu-shadow"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            🎨 BruTask — Made with Neubrutalism
          </div>
          <p className="text-xs text-gray-400 font-mono mt-3">
            Data tersimpan di localStorage browser kamu
          </p>
        </footer>
      </div>

      {/* Decorative bottom border */}
      <div className="h-3 bg-black w-full" />
    </div>
  );
}
