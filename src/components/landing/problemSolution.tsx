import { AlertCircle, Layers, Lock } from "lucide-react";
import { ReactNode } from "react";

export const ProblemSolutionSection = () => (
  <section className="py-20 bg-gradient-to-b from-slate-50 to-emerald-50/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Solve Your Productivity Pain Points
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          We've built solutions to the most common frustrations with task and
          note management.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <ProblemSolutionCard
          problem="Lost work due to crashes"
          solution="Auto-save every keystroke"
          icon={<AlertCircle className="w-6 h-6" />}
        />
        <ProblemSolutionCard
          problem="Scattered notes everywhere"
          solution="Unified, organized workspace"
          icon={<Layers className="w-6 h-6" />}
        />
        <ProblemSolutionCard
          problem="Data security concerns"
          solution="End-to-end encryption"
          icon={<Lock className="w-6 h-6" />}
        />
      </div>
    </div>
  </section>
);

type ProblemCard = {
  problem: string;
  solution: string;
  icon: ReactNode;
};

const ProblemSolutionCard = ({ problem, solution, icon }:ProblemCard) => (
  <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mb-4">
      {icon}
    </div>
    <h3 className="font-semibold text-slate-900 mb-2">Problem</h3>
    <p className="text-slate-600 mb-4">{problem}</p>
    <div className="border-t border-slate-200 pt-4">
      <h3 className="font-semibold text-emerald-700 mb-2">Solution</h3>
      <p className="text-slate-700 font-medium">{solution}</p>
    </div>
  </div>
);
