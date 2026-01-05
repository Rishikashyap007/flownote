import { CheckCircle2, Clock, Lock, Shield, Sparkles } from "lucide-react";
import { ReactNode } from "react";

export const DraftSafetyShowcase = () => (
  <section className="py-20 bg-white" id="features">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-4 border border-teal-200">
          <Sparkles className="w-4 h-4" />
          <span>Draft Safety Technology</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Your Work, Always Protected
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Advanced auto-save technology that captures every keystroke, so you
          never lose progress—even if your browser crashes.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <div className="space-y-6">
            <FeatureItem
              icon={<Clock />}
              title="Real-Time Auto-Save"
              description="Every change is instantly saved to the cloud. No manual saving required, ever."
            />
            <FeatureItem
              icon={<Shield />}
              title="Version History"
              description="Access previous versions of your notes and restore them at any time with one click."
            />
            <FeatureItem
              icon={<Lock />}
              title="Offline-First Design"
              description="Continue working without internet. All changes sync automatically when you reconnect."
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <DraftSafetyMockup />
        </div>
      </div>
    </div>
  </section>
);
type FeatureItemProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

const FeatureItem = ({ icon, title, description }: FeatureItemProps) => (
  <div className="flex space-x-4">
    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const DraftSafetyMockup = () => (
  <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-xl">
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 flex items-center justify-between">
        <span className="text-white font-medium text-sm">Meeting Notes</span>
        <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
          <span className="text-white text-xs">Saving...</span>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          <div className="h-4 bg-slate-200 rounded w-4/6"></div>
        </div>
        <div className="border-t border-slate-200 pt-4 space-y-2">
          <div className="h-3 bg-emerald-100 rounded w-full animate-pulse"></div>
          <div className="h-3 bg-emerald-100 rounded w-3/6 animate-pulse"></div>
        </div>
      </div>
    </div>

    <div className="mt-6 bg-white rounded-lg p-4 border border-emerald-200 flex items-start space-x-3">
      <div className="flex-shrink-0">
        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
      </div>
      <div>
        <p className="text-sm text-slate-700 font-medium">
          Last saved: just now
        </p>
        <p className="text-xs text-slate-500 mt-1">
          All changes are safely stored in the cloud
        </p>
      </div>
    </div>
  </div>
);
