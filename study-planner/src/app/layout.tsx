import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Study Planner',
  description: 'The ultimate student task planner',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0A0A0B] text-slate-100 selection:bg-indigo-500/30 min-h-screen flex flex-col`}>
        {/* Global Navigation */}
        <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold tracking-tight text-white hidden sm:block">StudyPlanner</span>
              </Link>
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/tasks" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Tasks
              </Link>
              <Link href="/tasks/new" className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 rounded-full transition-colors flex items-center gap-2">
                <span className="text-lg leading-none">+</span> <span className="hidden sm:inline">New Task</span>
              </Link>
            </div>
          </div>
        </nav>
        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
