import { Layers } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const Logo = () => (

  <Link href={'/'}>
     <div className="flex items-center space-x-2">
    <div className="w-9 h-9 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-lg flex items-center justify-center shadow-md">
      <Layers className="w-5 h-5 text-white" />
    </div>
    <span className="text-xl font-semibold text-slate-800">FlowNote</span>
  </div>
  </Link>
);
