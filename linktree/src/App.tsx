import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import { config } from "./config";

export default function App() {
  return (
    <main className="mx-auto w-full max-w-lg px-4 pb-12 pt-10">
      <Header />
      <div className="mt-8 space-y-8">
        {config.sections.map((s, i) => (
          <section key={s.title} className="rise" style={{ animationDelay: `${(i + 1) * 120}ms` }}>
            <h2 className="flex items-center justify-center gap-2 font-serif text-xl italic text-rosa-deep"><span aria-hidden>{s.emoji}</span>{s.title}</h2>
            {s.subtitle && <p className="mb-3 text-center text-sm text-soft">{s.subtitle}</p>}
            <ul className="space-y-3">{s.products.map((p) => <li key={p.name}><ProductCard p={p} /></li>)}</ul>
          </section>
        ))}
      </div>
      <footer className="mt-10 text-center text-xs leading-relaxed text-soft">
        <p>{config.disclosure}</p>
        <p className="mt-2">✿ feito com carinho ✿</p>
      </footer>
    </main>
  );
}
