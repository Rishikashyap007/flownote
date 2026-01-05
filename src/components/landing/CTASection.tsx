import { CheckCircle2 } from "lucide-react";

export const CTASection = () => (
  <section className="py-24 bg-gradient-to-br from-emerald-600 to-teal-700 relative overflow-hidden" id="pricing">
    <div className="absolute inset-0 bg-grid-white/10"></div>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
        Start Protecting Your Work Today
      </h2>
      <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
        Join thousands of professionals who trust FlowNote with their most important work.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
        <button className="px-8 py-4 bg-white text-emerald-700 rounded-lg hover:bg-emerald-50 transition-colors shadow-xl font-semibold text-lg">
          Start Free Trial
        </button>
        <button className="px-8 py-4 bg-emerald-800/50 text-white rounded-lg hover:bg-emerald-800 transition-colors border-2 border-white/30 font-semibold text-lg">
          Contact Sales
        </button>
      </div>
      <div className="flex items-center justify-center space-x-6 text-emerald-100">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>14-day free trial</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>No credit card</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Cancel anytime</span>
        </div>
      </div>
    </div>
  </section>
);