import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Todo, Category, TodoStats } from '@/types';

interface TodoStore {
  todos: Todo[];
  categories: Category[];
  filter: {
    status: 'all' | 'active' | 'completed';
    priority: 'all' | 'low' | 'medium' | 'high';
    category: 'all' | string;
    sortBy: 'createdAt' | 'dueDate' | 'priority';
  };
  searchQuery: string;

  // Todo actions
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  bulkDeleteTodos: (ids: string[]) => void;

  // Category actions
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Filter actions
  setStatusFilter: (status: 'all' | 'active' | 'completed') => void;
  setPriorityFilter: (priority: 'all' | 'low' | 'medium' | 'high') => void;
  setCategoryFilter: (category: 'all' | string) => void;
  setSortBy: (sortBy: 'createdAt' | 'dueDate' | 'priority') => void;
  setSearchQuery: (query: string) => void;

  // Getters
  getFilteredTodos: () => Todo[];
  getStats: () => TodoStats;
  getCategoryById: (id: string) => Category | undefined;
}

const createInitialCategories = (): Category[] => [
  { id: '1', name: 'Work', color: '#3b82f6', icon: '💼' },
  { id: '2', name: 'Personal', color: '#10b981', icon: '👤' },
  { id: '3', name: 'Shopping', color: '#f59e0b', icon: '🛒' },
  { id: '4', name: 'Health', color: '#ef4444', icon: '❤️' },
];

export const useTodoStore = create<TodoStore>((
  set,
  get,
) => ({
  todos: [],
  categories: createInitialCategories(),
  filter: {
    status: 'all',
    priority: 'all',
    category: 'all',
    sortBy: 'createdAt',
  },
  searchQuery: '',

  addTodo: (todo) => {
    const newTodo: Todo = {
      ...todo,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    set((state) => ({ todos: [...state.todos, newTodo] }));
  },

  updateTodo: (id, updates) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      ),
    }));
  },

  deleteTodo: (id) => {
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }));
  },

  toggleTodo: (id) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status: todo.status === 'completed' ? 'active' : 'completed',
              completedAt: todo.status === 'completed' ? undefined : Date.now(),
            }
          : todo
      ),
    }));
  },

  clearCompleted: () => {
    set((state) => ({
      todos: state.todos.filter((todo) => todo.status !== 'completed'),
    }));
  },

  bulkDeleteTodos: (ids) => {
    set((state) => ({
      todos: state.todos.filter((todo) => !ids.includes(todo.id)),
    }));
  },

  addCategory: (category) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    set((state) => ({ categories: [...state.categories, newCategory] }));
  },

  updateCategory: (id, updates) => {
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === id ? { ...cat, ...updates } : cat
      ),
    }));
  },

  deleteCategory: (id) => {
    set((state) => ({
      categories: state.categories.filter((cat) => cat.id !== id),
      todos: state.todos.map((todo) =>
        todo.category === id ? { ...todo, category: '1' } : todo
      ),
    }));
  },

  setStatusFilter: (status) => {
    set((state) => ({
      filter: { ...state.filter, status },
    }));
  },

  setPriorityFilter: (priority) => {
    set((state) => ({
      filter: { ...state.filter, priority },
    }));
  },

  setCategoryFilter: (category) => {
    set((state) => ({
      filter: { ...state.filter, category },
    }));
  },

  setSortBy: (sortBy) => {
    set((state) => ({
      filter: { ...state.filter, sortBy },
    }));
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  getFilteredTodos: () => {
    const { todos, filter, searchQuery } = get();
    let filtered = todos;

    // Status filter
    if (filter.status !== 'all') {
      filtered = filtered.filter((todo) => todo.status === filter.status);
    }

    // Priority filter
    if (filter.priority !== 'all') {
      filtered = filtered.filter((todo) => todo.priority === filter.priority);
    }

    // Category filter
    if (filter.category !== 'all') {
      filtered = filtered.filter((todo) => todo.category === filter.category);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          todo.description?.toLowerCase().includes(query) ||
          todo.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Sort
    return filtered.sort((a, b) => {
      if (filter.sortBy === 'createdAt') {
        return b.createdAt - a.createdAt;
      }
      if (filter.sortBy === 'dueDate') {
        return (a.dueDate || 0) - (b.dueDate || 0);
      }
      if (filter.sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return 0;
    });
  },

  getStats: (): TodoStats => {
    const todos = get().todos;
    const now = Date.now();

    return {
      total: todos.length,
      completed: todos.filter((t) => t.status === 'completed').length,
      active: todos.filter((t) => t.status === 'active').length,
      overdue: todos.filter(
        (t) => t.status === 'active' && t.dueDate && t.dueDate < now
      ).length,
      byPriority: {
        low: todos.filter((t) => t.priority === 'low').length,
        medium: todos.filter((t) => t.priority === 'medium').length,
        high: todos.filter((t) => t.priority === 'high').length,
      },
    };
  },

  getCategoryById: (id) => {
    return get().categories.find((cat) => cat.id === id);
  },
}),
{
  name: 'todo-store',
  storage: {
    getItem: (name) => {
      const item = localStorage.getItem(name);
      return item ? JSON.parse(item) : null;
    },
    setItem: (name, value) => {
      localStorage.setItem(name, JSON.stringify(value));
    },
    removeItem: (name) => {
      localStorage.removeItem(name);
    },
  },
}
);
