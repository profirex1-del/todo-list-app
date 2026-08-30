'use client';

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Category } from '@/types';
import clsx from 'clsx';

interface AddTodoFormProps {
  categories: Category[];
  onAdd: (data: {
    title: string;
    description: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
    dueDate?: number;
    tags: string[];
  }) => void;
  isLoading?: boolean;
}

export const AddTodoForm: React.FC<AddTodoFormProps> = ({
  categories,
  onAdd,
  isLoading = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categories[0]?.id || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState('');

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate: dueDate ? new Date(dueDate).getTime() : undefined,
      tags,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setCategory(categories[0]?.id || '');
    setPriority('medium');
    setTagInput('');
    setTags([]);
    setDueDate('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full py-3 px-4 rounded-lg bg-accent-blue text-white font-medium hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
      >
        <Plus size={20} />
        Add New Todo
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-dark-secondary border border-dark-border rounded-lg p-6 space-y-4"
    >
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-text mb-2">
          Task Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you want to do?"
          className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue placeholder-gray-muted"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-text mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details..."
          rows={3}
          className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue placeholder-gray-muted resize-none"
        />
      </div>

      {/* Category & Priority */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-text mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-text mb-2">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as any)}
            className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div>
        <label className="block text-sm font-medium text-gray-text mb-2">
          Due Date
        </label>
        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue"
        />
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-text mb-2">
          Tags
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTag();
              }
            }}
            placeholder="Add tag and press Enter"
            className="flex-1 px-3 py-2 bg-dark-tertiary border border-dark-border text-white rounded-lg focus:outline-none focus:border-accent-blue placeholder-gray-muted"
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="px-4 py-2 bg-dark-tertiary hover:bg-dark-border rounded-lg text-gray-text hover:text-white transition-colors"
          >
            Add
          </button>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag}
                className="px-3 py-1 rounded-full bg-accent-blue/20 text-accent-blue text-sm flex items-center gap-1"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-dark-border">
        <button
          type="submit"
          disabled={isLoading || !title.trim()}
          className={clsx(
            'flex-1 py-2 px-4 rounded-lg font-medium text-white transition-colors',
            isLoading || !title.trim()
              ? 'bg-accent-blue/50 cursor-not-allowed'
              : 'bg-accent-blue hover:bg-blue-600'
          )}
        >
          {isLoading ? 'Adding...' : 'Add Todo'}
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="flex-1 py-2 px-4 rounded-lg font-medium text-gray-text border border-dark-border hover:bg-dark-tertiary transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
