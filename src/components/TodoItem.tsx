'use client';

import React from 'react';
import { CheckCircle2, Circle, Trash2, Edit2, Tag, Calendar } from 'lucide-react';
import { Todo } from '@/types';
import { formatDistanceToNow, format } from 'date-fns';
import clsx from 'clsx';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  categoryColor?: string;
  categoryName?: string;
}

const priorityColors = {
  low: 'text-accent-blue',
  medium: 'text-accent-yellow',
  high: 'text-accent-red',
};

const priorityBgColors = {
  low: 'bg-accent-blue/10',
  medium: 'bg-accent-yellow/10',
  high: 'bg-accent-red/10',
};

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onEdit,
  onDelete,
  categoryColor,
  categoryName,
}) => {
  const isOverdue =
    todo.status === 'active' && todo.dueDate && todo.dueDate < Date.now();
  const isCompleted = todo.status === 'completed';

  return (
    <div
      className={clsx(
        'group p-4 rounded-lg border transition-all duration-200',
        isCompleted
          ? 'bg-dark-secondary/50 border-dark-border/50'
          : 'bg-dark-secondary border-dark-border hover:border-dark-tertiary'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className="flex-shrink-0 mt-1 p-1 hover:bg-dark-tertiary rounded transition-colors"
          aria-label="Toggle todo"
        >
          {isCompleted ? (
            <CheckCircle2 size={20} className="text-accent-green" />
          ) : (
            <Circle
              size={20}
              className={clsx(
                'transition-colors',
                isOverdue ? 'text-accent-red' : 'text-dark-tertiary'
              )}
            />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3
                className={clsx(
                  'font-medium text-sm transition-all',
                  isCompleted && 'line-through text-gray-muted'
                )}
              >
                {todo.title}
              </h3>
              {todo.description && (
                <p
                  className={clsx(
                    'text-xs mt-1 leading-relaxed',
                    isCompleted ? 'text-gray-muted' : 'text-gray-text'
                  )}
                >
                  {todo.description}
                </p>
              )}
            </div>

            {/* Priority Badge */}
            <div
              className={clsx(
                'flex-shrink-0 px-2 py-1 rounded text-xs font-medium capitalize',
                priorityBgColors[todo.priority],
                priorityColors[todo.priority]
              )}
            >
              {todo.priority}
            </div>
          </div>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
            {/* Category */}
            {categoryName && (
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-dark-tertiary/50">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: categoryColor }}
                />
                <span className="text-gray-text">{categoryName}</span>
              </div>
            )}

            {/* Due Date */}
            {todo.dueDate && (
              <div
                className={clsx(
                  'flex items-center gap-1 px-2 py-1 rounded',
                  isOverdue
                    ? 'bg-accent-red/10 text-accent-red'
                    : 'bg-dark-tertiary/50 text-gray-text'
                )}
              >
                <Calendar size={12} />
                {isOverdue ? 'Overdue' : format(todo.dueDate, 'MMM d')}
              </div>
            )}

            {/* Tags */}
            {todo.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-2 py-1 rounded bg-dark-tertiary/50 text-gray-text"
              >
                <Tag size={12} />
                {tag}
              </span>
            ))}

            {/* Created Date */}
            <span className="text-gray-muted ml-auto">
              {formatDistanceToNow(todo.createdAt, { addSuffix: true })}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 hover:bg-dark-tertiary rounded transition-colors text-gray-text hover:text-white"
            aria-label="Edit todo"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 hover:bg-accent-red/10 rounded transition-colors text-gray-text hover:text-accent-red"
            aria-label="Delete todo"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
