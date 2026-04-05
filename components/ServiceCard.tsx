"use client";
import { MessageCircle } from "lucide-react";

const colorMap: Record<string, { bg: string; text: string }> = {
  vpurple: { bg: "bg-vpurple-100", text: "text-vpurple-600" },
  blue: { bg: "bg-blue-100", text: "text-blue-600" },
  emerald: { bg: "bg-emerald-100", text: "text-emerald-600" },
  orange: { bg: "bg-orange-100", text: "text-orange-600" },
  pink: { bg: "bg-pink-100", text: "text-pink-600" },
  cyan: { bg: "bg-cyan-100", text: "text-cyan-600" },
};

const iconMap: Record<string, string> = {
  sparkles: "✨", paintbrush: "🎨", cpu: "🔧",
  plug: "⚡", scissors: "✂️", camera: "📷",
};

export default function ServiceCard({ service }: { service: any }) {
  const colors = colorMap[service.color] || colorMap.vpurple;
  const emoji = iconMap[service.icon] || "🔧";

  return (
    <div className="bg-white border border-vborder rounded-2xl p-5 hover:border-vpurple-300 hover:shadow-lg hover:shadow-vpurple-500/5 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-2xl ${colors.bg} flex items-center justify-center shrink-0 text-xl`}>
          {emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold">{service.name}</h3>
            <span className="text-sm font-extrabold text-vpurple-600">{service.price}</span>
          </div>
          <p className="text-xs text-vmuted mb-2">{service.provider} · {service.distance}</p>
          <div className="flex items-center gap-1 mb-3">
            <span className="text-xs text-amber-400">{"★".repeat(Math.round(parseFloat(service.rating)))}{"☆".repeat(5 - Math.round(parseFloat(service.rating)))}</span>
            <span className="text-[11px] text-vmuted">{service.rating} ({service.reviews} reviews)</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex-1 bg-gradient-to-br from-vpurple-600 to-vcyan-600 text-[11px] font-semibold py-2 rounded-lg text-center text-white hover:shadow-md transition-shadow">
              Book Now
            </button>
            <button className={`w-9 h-9 rounded-lg border border-vborder flex items-center justify-center text-vmuted hover:text-vpurple-500 hover:border-vpurple-300 transition-colors`}>
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
