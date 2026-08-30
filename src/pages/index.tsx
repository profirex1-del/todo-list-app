'use client';

import React, { useState } from 'react';
import { useTodoStore } from '@/store/todoStore';
import { AddTodoForm } from '@/components/AddTodoForm';
import { TodoItem } from '@/components/TodoItem';
import { StatsCard } from '@/components/StatsCard';
import { Search, Filter, Trash2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import clsx from 'clsx';

export default function HomePage() {
  const {
    todos,
    categories,
    filter,
    searchQuery,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setStatusFilter,
    setPriorityFilter,
    setCategoryFilter,
    setSortBy,
    setSearchQuery,
    getFilteredTodos,
    getStats,
    getCategoryById,
  } = useTodoStore();

  const filteredTodos = getFilteredTodos();
  const stats = getStats();

  const handleAddTodo = (data: any) => {
    addTodo({
      ...data,
      status: 'active',
    });
    toast.success('Task added!');
  };

  const handleDeleteTodo = (id: string) => {
    if (window.confirm('Delete this task?')) {
      deleteTodo(id);
      toast.success('Task deleted');
    }
  };

  const handleClearCompleted = () => {
    if (window.confirm(`Delete ${stats.completed} completed tasks?`)) {
      clearCompleted();
      toast.success(`Cleared ${stats.completed} completed tasks`);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Header */}
      <header className="border-b border-dark-border bg-dark-secondary/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">✓ Todo List</h1>
              <p className="text-sm text-gray-muted">Organize your tasks efficiently</p>
            </div>
            {stats.completed > 0 && (
              <button
                onClick={handleClearCompleted}
                className="px-4 py-2 rounded-lg bg-accent-red/10 text-accent-red hover:bg-accent-red/20 transition-colors flex items-center gap-2 text-sm"
              >
                <Trash2 size={16} />
                Clear ({stats.completed})
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Filters & Form */}
          <div className="lg:col-span-1 space-y-6">
            {/* Add Todo Form */}
            <AddTodoForm categories={categories} onAdd={handleAddTodo} />

            {/* Search */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-muted"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
                className="w-full pl-10 pr-4 py-2 bg-dark-secondary border border-dark-border rounded-lg text-white placeholder-gray-muted focus:outline-none focus:border-accent-blue transition-colors"
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-text mb-2">
                Status
              </label>
              <div className="space-y-2">
                {(['all', 'active', 'completed'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={clsx(
                      'w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                      filter.status === status
                        ? 'bg-accent-blue text-white'
                        : 'bg-dark-secondary border border-dark-border text-gray-text hover:text-white'
                    )}
                  >
                    {status === 'all' && '📋 All Tasks'}
                    {status === 'active' && '⚡ Active'}
                    {status === 'completed' && '✓ Completed'}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-text mb-2">
                Priority
              </label>
              <div className="space-y-2">
                {(['all', 'low', 'medium', 'high'] as const).map((priority) => (
                  <button
                    key={priority}
                    onClick={() => setPriorityFilter(priority)}
                    className={clsx(
                      'w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                      filter.priority === priority
                        ? 'bg-accent-blue text-white'
                        : 'bg-dark-secondary border border-dark-border text-gray-text hover:text-white'
                    )}
                  >
                    {priority === 'all' && '🎯 All'}
                    {priority === 'high' && '🔴 High'}
                    {priority === 'medium' && '🟡 Medium'}
                    {priority === 'low' && '🔵 Low'}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-text mb-2">
                Category
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setCategoryFilter('all')}
                  className={clsx(
                    'w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                    filter.category === 'all'
                      ? 'bg-accent-blue text-white'
                      : 'bg-dark-secondary border border-dark-border text-gray-text hover:text-white'
                  )}
                >
                  📂 All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={clsx(
                      'w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left',
                      filter.category === cat.id
                        ? 'bg-accent-blue text-white'
                        : 'bg-dark-secondary border border-dark-border text-gray-text hover:text-white'
                    )}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-text mb-2">
                Sort By
              </label>
              <select
                value={filter.sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 bg-dark-secondary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue"
              >
                <option value="createdAt">Newest First</option>
                <option value="dueDate">Due Date</option>
                <option value="priority">By Priority</option>
              </select>
            </div>
          </div>

          {/* Right Column - Tasks & Stats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <StatsCard stats={stats} />

            {/* Tasks */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">
                  {filter.status === 'completed' && (
                    <>
                      <CheckCircle2 size={20} className="inline mr-2" />
                      Completed
                    </>
                  )}
                  {filter.status === 'active' && '⚡ Active Tasks'}
                  {filter.status === 'all' && 'All Tasks'}
                </h2>
                <span className="text-sm text-gray-muted">
                  {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>

              {filteredTodos.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">📭</div>
                  <p className="text-gray-muted">No tasks found</p>
                  {searchQuery && (
                    <p className="text-sm text-gray-muted mt-1">
                      Try adjusting your search query
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredTodos.map((todo) => {
                    const category = getCategoryById(todo.category);
                    return (
                      <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={toggleTodo}
                        onEdit={(todo) => {
                          // TODO: Implement edit modal
                          console.log('Edit:', todo);
                        }}
                        onDelete={handleDeleteTodo}
                        categoryName={category?.name}
                        categoryColor={category?.color}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
