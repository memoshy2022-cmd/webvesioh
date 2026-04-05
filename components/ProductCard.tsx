"use client";
import { useState } from "react";
import { Heart, Plus } from "lucide-react";

export default function ProductCard({ product }: { product: any }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white border border-vborder rounded-2xl overflow-hidden hover:border-vpurple-300 hover:shadow-lg hover:shadow-vpurple-500/5 hover:-translate-y-0.5 transition-all duration-300">
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-400" />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white ${product.badgeColor}`}>
            {product.badge}
          </span>
        )}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center transition-colors shadow-sm ${liked ? "text-red-400" : "text-gray-400 hover:text-red-400"}`}
        >
          <Heart className="w-4 h-4" fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-3.5">
        <p className="text-[11px] text-vlight font-medium mb-0.5">{product.vendor} · ⭐ {product.rating}</p>
        <p className="text-sm font-semibold leading-snug mb-2 line-clamp-2">{product.name}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-base font-extrabold text-vpurple-600">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-vlight line-through ml-1.5">${product.originalPrice}</span>
            )}
          </div>
          <button className="w-9 h-9 rounded-xl bg-gradient-to-br from-vpurple-600 to-vcyan-600 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
