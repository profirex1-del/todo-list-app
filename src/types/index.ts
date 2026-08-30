export type Priority = 'low' | 'medium' | 'high';
export type TodoStatus = 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  status: TodoStatus;
  createdAt: number;
  completedAt?: number;
  dueDate?: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface TodoStats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
}
