import Link from 'next/link';
import { CheckCircle, Calendar, BookOpen, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10 flex flex-col items-center">
        {/* Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300 mb-8 backdrop-blur-sm shadow-xl shadow-black/20">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
          The Ultimate Student Task Planner
        </div>

        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">Master your schedule,</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">crush your goals.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            Stay on top of assignments, track your progress, and manage your study time efficiently with a beautifully simple workspace designed just for students.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/tasks" 
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:bg-slate-200 rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              Open Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
          {[
            {
              title: "Task Tracking",
              description: "Never miss a deadline again with our intuitive assignment tracker and priority system.",
              icon: <CheckCircle className="w-6 h-6 text-indigo-400" />,
            },
            {
              title: "Study Schedule",
              description: "Time-block your study sessions and stay focused with integrated productivity tools.",
              icon: <Calendar className="w-6 h-6 text-purple-400" />,
            },
            {
              title: "Course Management",
              description: "Organize tasks by class, track syllabus requirements, and monitor your progress.",
              icon: <BookOpen className="w-6 h-6 text-pink-400" />,
            }
          ].map((feature, i) => (
            <div 
              key={i} 
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:bg-white/[0.04] transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
