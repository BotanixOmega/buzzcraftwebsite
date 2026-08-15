import { found } from "@/lib/site";

/**
 * The FOUND system map. The five stages are real, crawlable HTML;
 * the gold signal path is decorative enhancement only.
 */
export default function FoundMap() {
  return (
    <div className="relative mt-10">
      {/* Decorative signal path (desktop) */}
      <svg
        aria-hidden="true"
        className="absolute -top-1 left-0 hidden h-8 w-full lg:block"
        viewBox="0 0 1000 32"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 16 H1000"
          stroke="var(--color-silver)"
          strokeWidth="2"
        />
        <path
          className="found-path"
          d="M0 16 H1000"
          stroke="var(--color-gold)"
          strokeWidth="3"
        />
      </svg>

      <ol className="relative grid gap-6 border-l-2 border-gold pl-6 lg:grid-cols-5 lg:gap-5 lg:border-l-0 lg:pl-0">
        {found.map((stage) => (
          <li key={stage.letter} className="relative lg:pt-8">
            {/* Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 block h-3.5 w-3.5 rounded-full border-2 border-paper bg-gold lg:left-0 lg:top-[9px]"
            />
            <p className="font-display text-3xl font-extrabold leading-none">
              <span className="text-goldshade">{stage.letter}</span>
              <span className="sr-only">: {stage.name}</span>
            </p>
            <h3 className="mt-1 font-display text-lg font-bold">{stage.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-suit">{stage.what}</p>
            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-widest text-goldshade">
              {stage.how}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
