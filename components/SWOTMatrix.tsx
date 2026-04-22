import { FC } from "react";
import { TrendingUp, TrendingDown, Target, AlertOctagon, Plus, Minus } from "lucide-react";
import type { SWOTData } from "@/types/swot";

interface SWOTMatrixProps {
  data: SWOTData;
}

const SectionCard: FC<{
  title: string;
  icon: React.ReactNode;
  items: string[];
  bgColor: string;
  borderColor: string;
  iconBg: string;
}> = ({ title, icon, items, bgColor, borderColor, iconBg }) => (
  <div className={`rounded-xl border ${borderColor} ${bgColor} backdrop-blur-sm transition-all hover:shadow-lg hover:-translate-y-0.5 duration-200`}>
    <div className={`flex items-center gap-2 p-4 border-b ${borderColor}`}>
      <div className={`p-1.5 rounded-lg ${iconBg}`}>
        {icon}
      </div>
      <h3 className="font-bold text-lg text-slate-800">{title}</h3>
      <span className="ml-auto text-xs font-medium text-slate-400 bg-white/50 px-2 py-0.5 rounded-full">
        {items.length}
      </span>
    </div>
    <div className="p-4">
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="text-sm text-slate-700 leading-relaxed flex items-start gap-2 group"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mt-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-400 italic">No items identified</p>
      )}
    </div>
  </div>
);

export function SWOTMatrix({ data }: SWOTMatrixProps) {
  return (
    <div className="space-y-6">
      {/* 2x2 Grid Layout - ALL 4 COMPONENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* STRENGTHS - Top Left */}
        <SectionCard
          title="📈 STRENGTHS (Forces)"
          icon={<TrendingUp className="w-4 h-4 text-emerald-700" />}
          items={data.strengths}
          bgColor="bg-gradient-to-br from-emerald-50/50 to-white"
          borderColor="border-emerald-200"
          iconBg="bg-emerald-100"
        />

        {/* WEAKNESSES - Top Right */}
        <SectionCard
          title="📉 WEAKNESSES (Faiblesses)"
          icon={<TrendingDown className="w-4 h-4 text-rose-700" />}
          items={data.weaknesses}
          bgColor="bg-gradient-to-br from-rose-50/50 to-white"
          borderColor="border-rose-200"
          iconBg="bg-rose-100"
        />

        {/* OPPORTUNITIES - Bottom Left */}
        <SectionCard
          title="🎯 OPPORTUNITIES"
          icon={<Target className="w-4 h-4 text-blue-700" />}
          items={data.opportunities}
          bgColor="bg-gradient-to-br from-blue-50/50 to-white"
          borderColor="border-blue-200"
          iconBg="bg-blue-100"
        />

        {/* THREATS - Bottom Right */}
        <SectionCard
          title="⚠️ THREATS (Menaces)"
          icon={<AlertOctagon className="w-4 h-4 text-amber-700" />}
          items={data.threats}
          bgColor="bg-gradient-to-br from-amber-50/50 to-white"
          borderColor="border-amber-200"
          iconBg="bg-amber-100"
        />
      </div>

      {/* Strategic Summary Section */}
      <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1 bg-indigo-100 rounded-lg">
            <Plus className="w-3.5 h-3.5 text-indigo-600" />
            <Minus className="w-3.5 h-3.5 text-indigo-600 -mt-1" />
          </div>
          <h4 className="font-semibold text-slate-700">Strategic Insights</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
          <div className="flex items-start gap-2">
            <span className="font-medium text-emerald-600">Leverage:</span>
            <span>Use your {data.strengths.length} strengths to capitalize on {data.opportunities.length} market opportunities.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-medium text-rose-600">Improve:</span>
            <span>Address {data.weaknesses.length} weaknesses to mitigate {data.threats.length} external threats.</span>
          </div>
        </div>
      </div>
    </div>
  );
}