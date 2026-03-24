"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, MoreHorizontal, BookOpen, Loader2 } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTasks() {
      try {
        const res = await fetch('/api/tasks', { cache: 'no-store' }); // Ensure fresh fetch
        if (!res.ok) throw new Error('Failed to fetch tasks');
        
        const data = await res.json();
        setTasks(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load tasks.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchTasks();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">My Tasks</h1>
          <p className="text-slate-400">Manage your assignments and reading lists.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'To Do', 'Completed'].map((filter, i) => (
            <button 
              key={filter}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-4" />
          <p className="text-slate-400 font-medium tracking-wide">Fetching your tasks...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 mb-8 flex items-center justify-center">
          {error}
        </div>
      )}

      {/* Task Grid */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tasks.map((task) => (
            <div 
              key={task.id}
              className="group p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 relative flex flex-col h-full animate-fade-in-up"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider
                  ${!task.completed ? 'bg-slate-500/10 text-slate-300' : 'bg-emerald-500/10 text-emerald-400 opacity-70'}
                `}>
                  {task.completed ? 'completed' : 'todo'}
                </div>
                <button className="text-slate-500 hover:text-white transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <h3 className={`text-lg font-semibold mb-2 line-clamp-2 ${task.completed ? 'text-slate-500 line-through' : 'text-white'}`}>
                {task.title}
              </h3>
              
              <div className={`flex items-center gap-2 text-sm font-medium mb-5 ${task.completed ? 'text-slate-600' : 'text-indigo-300'}`}>
                <BookOpen className="w-4 h-4" />
                {task.subject}
              </div>

              {/* Push remaining content to bottom */}
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <div className={`flex items-center gap-1.5 text-sm ${task.completed ? 'text-slate-600' : 'text-slate-400'}`}>
                  <Calendar className="w-4 h-4" />
                  <span className={task.priority === 'high' && !task.completed ? 'text-rose-400 font-medium' : ''}>
                    {task.dueDate}
                  </span>
                </div>
                
                {task.priority === 'high' && !task.completed && (
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-rose-400 bg-rose-400/10 px-2 py-1 rounded shrink-0 ml-2">
                    High Priority
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {/* Add New Task Card */}
          <Link href="/tasks/new" className="group p-5 rounded-2xl border border-dashed border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-300 flex flex-col items-center justify-center min-h-[220px] gap-3">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all text-slate-400">
              <span className="text-2xl leading-none mb-1">+</span>
            </div>
            <span className="font-medium text-slate-400 group-hover:text-indigo-300 transition-colors">Create Task</span>
          </Link>
        </div>
      )}
    </main>
  );
}
