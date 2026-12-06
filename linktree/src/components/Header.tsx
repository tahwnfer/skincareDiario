import { Facebook, Globe, Instagram, Music2, Youtube } from "lucide-react";
import { config, type Social } from "../config";

const icons: Record<Social["type"], typeof Globe> = { instagram: Instagram, facebook: Facebook, tiktok: Music2, youtube: Youtube, site: Globe };

export default function Header() {
  const { brand, site, socials } = config;
  return (
    <header className="rise flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-br from-rosa to-petal p-1 shadow-lg shadow-rosa/40">
        {brand.photo
          ? <img src={brand.photo} alt={brand.name} className="h-28 w-28 rounded-full border-4 border-white object-cover" />
          : <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-petal font-serif text-4xl text-rosa-deep">{brand.name.charAt(0)}</div>}
      </div>
      <h1 className="mt-4 font-serif text-3xl text-rosa-deep">{brand.name}</h1>
      <p className="mt-1 text-soft">{brand.tagline}</p>
      {site.url && <a href={site.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-rosa-deep underline decoration-rosa underline-offset-4"><Globe size={14} />{site.label}</a>}
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {socials.map((s) => { const Icon = icons[s.type]; return (
          <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} ${s.handle}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-petal bg-white/80 px-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-rosa"><Icon size={16} className="text-rosa-deep" />{s.handle}</a></li>
        ); })}
      </ul>
    </header>
  );
}
