'use client';

import React from 'react';
import { BarChart3, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { TodoStats } from '@/types';
import clsx from 'clsx';

interface StatsCardProps {
  stats: TodoStats;
}

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon, label, value, color }) => (
  <div className="flex items-center gap-3 p-4 rounded-lg bg-dark-secondary border border-dark-border">
    <div className={clsx('p-2 rounded-lg', color)}>{icon}</div>
    <div>
      <p className="text-xs text-gray-muted">{label}</p>
      <p className="text-lg font-semibold text-white">{value}</p>
    </div>
  </div>
);

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  const completionPercent =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatItem
          icon={<BarChart3 size={20} className="text-accent-blue" />}
          label="Total Tasks"
          value={stats.total}
          color="bg-accent-blue/10"
        />
        <StatItem
          icon={<CheckCircle2 size={20} className="text-accent-green" />}
          label="Completed"
          value={stats.completed}
          color="bg-accent-green/10"
        />
        <StatItem
          icon={<Zap size={20} className="text-accent-yellow" />}
          label="Active"
          value={stats.active}
          color="bg-accent-yellow/10"
        />
        <StatItem
          icon={<AlertCircle size={20} className="text-accent-red" />}
          label="Overdue"
          value={stats.overdue}
          color="bg-accent-red/10"
        />
      </div>

      {/* Progress Bar */}
      <div className="p-4 rounded-lg bg-dark-secondary border border-dark-border">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-gray-text">Overall Progress</p>
          <p className="text-sm font-semibold text-white">{completionPercent}%</p>
        </div>
        <div className="w-full h-2 bg-dark-tertiary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-blue to-accent-green transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="p-4 rounded-lg bg-dark-secondary border border-dark-border">
        <p className="text-sm font-medium text-gray-text mb-3">By Priority</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-accent-red">● High</span>
            <span className="text-white font-medium">{stats.byPriority.high}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-accent-yellow">● Medium</span>
            <span className="text-white font-medium">{stats.byPriority.medium}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-accent-blue">● Low</span>
            <span className="text-white font-medium">{stats.byPriority.low}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
