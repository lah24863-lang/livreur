import Link from "next/link";

interface PageHeroAction {
  href: string;
  label: string;
  primary?: boolean;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  actions?: PageHeroAction[];
  tone?: "default" | "emerald" | "sky" | "pink" | "violet" | "amber" | "orange" | "slate";
  className?: string;
}

const toneClasses: Record<NonNullable<PageHeroProps["tone"]>, string> = {
  default: "from-slate-950 via-slate-900 to-emerald-900 text-white",
  emerald: "from-emerald-950 via-emerald-900 to-emerald-700 text-white",
  sky: "from-sky-950 via-sky-900 to-cyan-700 text-white",
  pink: "from-pink-950 via-rose-900 to-pink-700 text-white",
  violet: "from-violet-950 via-violet-900 to-fuchsia-700 text-white",
  amber: "from-amber-950 via-amber-900 to-orange-700 text-white",
  orange: "from-orange-600 via-orange-500 to-red-500 text-white",
  slate: "from-slate-900 via-slate-800 to-slate-700 text-white",
};

export function PageHero({
  eyebrow,
  title,
  description,
  badge,
  actions,
  tone = "default",
  className,
}: PageHeroProps) {
  return (
    <section className={`overflow-hidden rounded-[2rem] border border-slate-200/70 bg-gradient-to-br p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] sm:p-10 ${toneClasses[tone]} ${className ?? ""}`}>
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">{eyebrow}</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-200">{description}</p>
        {badge ? <div className="mt-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100">{badge}</div> : null}
        {actions ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${action.primary ? "bg-white text-slate-900 hover:bg-slate-100" : "border border-white/20 bg-white/10 text-white hover:bg-white/15"}`}
              >
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
