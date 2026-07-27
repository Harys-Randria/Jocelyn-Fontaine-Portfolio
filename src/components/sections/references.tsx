import { references } from "@/content/profile";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function References({ dict }: { dict: Dictionary }) {
  // Dupliqué une fois pour que le marquee boucle sans saut à -50%.
  const track = [...references, ...references];

  return (
    <section aria-label={dict.references.title} className="border-y border-border-subtle py-10">
      <p className="mb-6 text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle">
        {dict.references.title}
      </p>

      <div className="marquee relative overflow-hidden">
        {/* Fond dégradé sur les bords. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28"
        />

        <ul className="marquee-track flex w-max items-center gap-10 px-6 sm:gap-14">
          {track.map((name, index) => (
            <li
              key={`${name}-${index}`}
              aria-hidden={index >= references.length}
              className="whitespace-nowrap font-display text-lg font-semibold text-fg-subtle transition-colors hover:text-fg sm:text-xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
