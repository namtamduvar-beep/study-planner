"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function NewTaskPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const newTask = {
      title: formData.get('title') as string,
      dueDate: formData.get('dueDate') as string,
      subject: formData.get('subject') as string,
      priority: formData.get('priority') as string,
      completed: false
    };

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) throw new Error('Failed to create task');
      
      router.push('/tasks');
      router.refresh();
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-12 relative z-10">
      <div className="mb-8">
        <Link href="/tasks" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to tasks
        </Link>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Create New Task</h1>
        <p className="text-slate-400">Add a new assignment or reading to your planner.</p>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 mb-8">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white/[0.02] border border-white/5 p-6 sm:p-8 rounded-2xl shadow-xl shadow-black/50 backdrop-blur-sm animate-fade-in-up">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-slate-300">
            Task Title <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            placeholder="e.g. Calculus Problem Set #4"
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600/70 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="dueDate" className="block text-sm font-medium text-slate-300">
              Due Date <span className="text-rose-400">*</span>
            </label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              required
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all [color-scheme:dark]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="priority" className="block text-sm font-medium text-slate-300">
              Priority Ranking
            </label>
            <select
              id="priority"
              name="priority"
              defaultValue="medium"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="block text-sm font-medium text-slate-300">
            Subject / Course
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="e.g. MATH 104"
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600/70 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-4">
          <Link
            href="/tasks"
            className="px-6 py-3 rounded-xl font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Create Task'
            )}
          </button>
        </div>
      </form>
    </main>
  );
}
