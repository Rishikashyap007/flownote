// interface StatsCardProps {
//   title: string;
//   value: number;
//   accent?: "emerald" | "amber";
// }

// const accentMap = {
//   emerald: "text-emerald-600",
//   amber: "text-amber-600",
// };

// export default function StatsCard({
//   title,
//   value,
//   accent,
// }: StatsCardProps) {
//   return (
//     <div className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
//       <p className="text-sm text-slate-500">{title}</p>
//       <h2
//         className={`mt-2 text-3xl font-bold ${
//           accent ? accentMap[accent] : "text-slate-900"
//         }`}
//       >
//         {value}
//       </h2>
//     </div>
//   );
// }


interface StatsCardProps {
  title: string;
  value: number;
  accent?: "emerald" | "amber";
}

const accentConfig = {
  emerald: {
    bar: "bg-emerald-500",
    glow: "hover:shadow-[0_20px_50px_rgba(16,185,129,0.25)]",
    text: "text-emerald-600",
    bg: "from-emerald-50/60 to-transparent",
  },
  amber: {
    bar: "bg-amber-500",
    glow: "hover:shadow-[0_20px_50px_rgba(245,158,11,0.25)]",
    text: "text-amber-600",
    bg: "from-amber-50/60 to-transparent",
  },
};

export default function StatsCard({
  title,
  value,
  accent,
}: StatsCardProps) {
  const styles = accent ? accentConfig[accent] : null;

  return (
    <div
      className={`
        group relative overflow-hidden
        rounded-2xl bg-white
        p-6
        shadow-[0_8px_30px_rgba(0,0,0,0.05)]
        transition-all duration-300
        hover:-translate-y-1
        ${styles?.glow ?? "hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"}
      `}
    >
      {/* subtle gradient wash */}
      {styles && (
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.bg}`}
        />
      )}

      {/* accent bar */}
      {styles && (
        <span
          className={`absolute left-0 top-6 h-10 w-1.5 rounded-r-full ${styles.bar}`}
        />
      )}

      {/* content */}
      <div className="relative">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h2
          className={`mt-3 text-4xl font-bold tracking-tight ${
            styles ? styles.text : "text-slate-900"
          }`}
        >
          {value}
        </h2>

        {/* micro hint */}
        {/* <p className="mt-1 text-xs text-slate-400 opacity-0 transition group-hover:opacity-100">
          Updated just now
        </p> */}
      </div>
    </div>
  );
}
