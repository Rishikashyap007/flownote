import { CheckCircle2, ChevronRight, Save, Shield } from "lucide-react";

export const HeroSection = () => (
  <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
    <div className=" mx-auto">
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-emerald-200">
          <Shield className="w-4 h-4" />
          <span>Secure & Auto-Saved</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
          Never Lose Your Work Again
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed">
          A secure task and notes manager with intelligent draft safety. Focus on your ideas while we protect your work, automatically.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group">
            <span className="font-semibold">Start Free Trial</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-white text-slate-900 rounded-lg hover:bg-slate-50 transition-colors border-2 border-slate-200 shadow-sm">
            Watch Demo
          </button>
        </div>
        <p className="text-sm text-slate-500 mt-6">Free 14-day trial • No credit card required • Cancel anytime</p>
      </div>
      
      <HeroVisual />
    </div>
  </section>
);

const HeroVisual = () => (
  <div className="relative max-w-5xl mx-auto">
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
      {/* Browser Chrome */}
      <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center space-x-2">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-slate-500 ml-4">
          flownote.app/dashboard
        </div>
      </div>
      
      {/* App Interface */}
      <div className="p-8 bg-gradient-to-br from-slate-50 to-emerald-50/30">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Tasks Panel */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Today's Tasks</h3>
              <span className="text-xs text-emerald-600 font-medium">3 remaining</span>
            </div>
            <div className="space-y-3">
              <TaskItem completed text="Review project proposal" />
              <TaskItem text="Update documentation" />
              <TaskItem text="Team meeting at 3 PM" />
            </div>
          </div>
          
          {/* Notes Panel */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Recent Notes</h3>
              <div className="flex items-center space-x-1 text-emerald-600">
                <Save className="w-3 h-3" />
                <span className="text-xs font-medium">Auto-saved</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-slate-200 rounded w-full"></div>
              <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              <div className="h-3 bg-slate-200 rounded w-4/6"></div>
              <div className="h-3 bg-emerald-100 rounded w-3/6 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    {/* Floating Badge */}
    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-2">
      <Shield className="w-5 h-5" />
      <span className="font-semibold">Protected & Encrypted</span>
    </div>
  </div>
);

type TaskItem ={
  completed?:boolean,
  text:string
}

const TaskItem = ({ completed, text }:TaskItem) => (
  <div className="flex items-center space-x-3">
    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
      completed ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300'
    }`}>
      {completed && <CheckCircle2 className="w-3 h-3 text-white" />}
    </div>
    <span className={`text-sm ${completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
      {text}
    </span>
  </div>
);