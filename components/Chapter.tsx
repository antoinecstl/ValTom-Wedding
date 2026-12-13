import type { ReactNode } from "react";

type ChapterProps = {
  id: string;
  number: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  tone?: "paper" | "cream";
  children: ReactNode;
};

/** Une section du site : chaque « chapitre » suit le fil du week-end. */
export default function Chapter({ id, number, kicker, title, intro, tone = "paper", children }: ChapterProps) {
  return (
    <section id={id} className={`chapter chapter-${tone}`}>
      <div className="container">
        <header className="chapter-head">
          <span className="chapter-number" aria-hidden>
            {number}
          </span>
          <span className="kicker">{kicker}</span>
          <h2>{title}</h2>
          <Sprig />
          {intro ? <div className="chapter-intro">{intro}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Petite branche fleurie reprenant les couleurs de la couronne. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 160 24" aria-hidden>
      <path d="M8 12 C 40 4, 60 20, 80 12 S 120 4, 152 12" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <ellipse cx="44" cy="9" rx="6" ry="3" fill="var(--leaf)" transform="rotate(-25 44 9)" />
      <ellipse cx="116" cy="15" rx="6" ry="3" fill="var(--leaf)" transform="rotate(25 116 15)" />
      <circle cx="66" cy="13" r="4.5" fill="var(--ochre)" />
      <circle cx="80" cy="11" r="5.5" fill="var(--plum)" />
      <circle cx="94" cy="13" r="4.5" fill="var(--teal)" />
    </svg>
  );
}
