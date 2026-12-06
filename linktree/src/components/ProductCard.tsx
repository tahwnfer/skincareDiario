import { ArrowUpRight } from "lucide-react";
import type { Product } from "../config";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer sponsored"
      className="group flex min-h-20 items-center gap-3 rounded-3xl border border-petal bg-white/90 p-3 shadow-sm shadow-rosa/20 transition hover:-translate-y-0.5 hover:border-rosa hover:shadow-md">
      {p.image
        ? <img src={p.image} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
        : <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-petal text-3xl">{p.emoji ?? "🌸"}</span>}
      <span className="min-w-0 flex-1">
        <span className="block font-bold leading-tight">{p.name}</span>
        {p.description && <span className="block text-sm text-soft">{p.description}</span>}
        {p.price && <span className="mt-0.5 block text-sm font-bold text-rosa-deep">{p.price}</span>}
      </span>
      <ArrowUpRight size={20} className="shrink-0 text-rosa transition group-hover:text-rosa-deep" />
    </a>
  );
}
