import { CheckCircle2, Clock, FileText, Layers, Lock, Shield } from "lucide-react";

export const FeaturesGrid = () => {
  const features = [
    { icon: <FileText />, title: "Rich Text Editor", desc: "Format your notes beautifully with markdown support and live preview." },
    { icon: <CheckCircle2 />, title: "Smart Task Lists", desc: "Create, organize, and track tasks with priorities and deadlines." },
    { icon: <Shield />, title: "Secure Authentication", desc: "Enterprise-grade security with multi-factor authentication support." },
    { icon: <Layers />, title: "Nested Organization", desc: "Organize with folders, tags, and smart collections that work for you." },
    { icon: <Clock />, title: "Version History", desc: "Travel back in time and restore any previous version of your work." },
    { icon: <Lock />, title: "Private & Encrypted", desc: "Your data is encrypted at rest and in transit. Always." }
  ];

  return (
    <section className="py-20 bg-white" id="security">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-emerald-300 transition-colors">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};