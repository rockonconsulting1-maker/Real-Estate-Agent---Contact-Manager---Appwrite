'use client';

import { useState } from 'react';
import { mockTasks } from '@/lib/mock-data';
import type { Task } from '@/lib/types';

const CATEGORY_ICONS: Record<string, string> = {
  'follow-up': '📞',
  showing: '🏠',
  paperwork: '📄',
  marketing: '📣',
  admin: '⚙️',
  personal: '👤',
};

function TaskRow({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  return (
    <div className={`px-4 py-3.5 border-b border-[#F2F2F7] last:border-b-0 flex items-start gap-3 hover:bg-[#F9F9F9] transition-colors ${task.completed ? 'opacity-50' : ''}`}>
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
          task.completed
            ? 'bg-[#34C759] border-[#34C759] text-white'
            : 'border-[#C7C7CC] hover:border-[#34C759]'
        }`}
      >
        {task.completed && <span className="text-[10px]">✓</span>}
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${task.completed ? 'line-through text-[#AEAEB2]' : 'text-[#1C1C1E]'}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-[11px] text-[#636366] mt-0.5 line-clamp-1">{task.description}</p>
        )}
        {task.contactName && (
          <p className="text-[11px] text-[#007AFF] mt-0.5">👤 {task.contactName}</p>
        )}
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            task.priority === 'High' ? 'bg-[#FFE5E5] text-[#FF3B30]' :
            task.priority === 'Medium' ? 'bg-[#FFF3E0] text-[#FF9500]' :
            'bg-[#F2F2F7] text-[#636366]'
          }`}>
            {task.priority}
          </span>
          <span className="text-[10px] bg-[#F2F2F7] text-[#636366] px-2 py-0.5 rounded-full">
            {CATEGORY_ICONS[task.category]} {task.category}
          </span>
          <span className="text-[10px] text-[#AEAEB2]">
            Due: {task.dueDate}{task.dueTime ? ` at ${task.dueTime}` : ''}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TasksPage() {
  const [tasks, setTasks] = useState(mockTasks);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('pending');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'High' | 'Medium' | 'Low'>('all');

  const toggle = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const filtered = tasks
    .filter(t => {
      if (filter === 'pending') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    })
    .filter(t => priorityFilter === 'all' || t.priority === priorityFilter);

  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  const byCategory = (cat: string) => pending.filter(t => t.category === cat);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Tasks</h1>
          <p className="text-sm text-[#636366] mt-0.5">{pending.length} pending · {completed.length} completed</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
          + New Task
        </button>
      </div>

      {/* Category summary */}
      <div className="grid grid-cols-6 gap-2 mb-5">
        {Object.entries(CATEGORY_ICONS).map(([cat, icon]) => (
          <div key={cat} className="card border border-[#E5E5EA]/50 p-3 text-center">
            <p className="text-lg">{icon}</p>
            <p className="text-lg font-bold text-[#1C1C1E]">{byCategory(cat).length}</p>
            <p className="text-[9px] text-[#636366] capitalize">{cat}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E5E5EA] p-1">
          {(['pending', 'all', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                filter === f ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'
              }`}
            >
              {f === 'pending' ? '⏳ Pending' : f === 'completed' ? '✅ Done' : 'All'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E5E5EA] p-1">
          {(['all', 'High', 'Medium', 'Low'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                priorityFilter === p ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'
              }`}
            >
              {p === 'all' ? 'All Priority' :
               p === 'High' ? '🔴 High' :
               p === 'Medium' ? '🟡 Medium' :
               '🟢 Low'}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="card border border-[#E5E5EA]/50">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[#AEAEB2] text-sm">No tasks found</p>
          </div>
        ) : (
          filtered.map(task => (
            <TaskRow key={task.id} task={task} onToggle={toggle} />
          ))
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-5 card border border-[#E5E5EA]/50 p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-[#1C1C1E]">Overall Progress</p>
          <p className="text-sm text-[#636366]">{completed.length}/{tasks.length} completed</p>
        </div>
        <div className="h-2 bg-[#F2F2F7] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[#34C759]"
            style={{ width: `${Math.round((completed.length / tasks.length) * 100)}%` }}
          />
        </div>
        <p className="text-[11px] text-[#AEAEB2] mt-1.5">{Math.round((completed.length / tasks.length) * 100)}% done</p>
      </div>
    </div>
  );
}
