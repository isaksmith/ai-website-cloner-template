import Image from "next/image";
import Link from "next/link";
import { useCaseCards } from "@/data/home-content";
import { ChevronRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function UseCasesSection() {
  return (
    <section
      id="home-use-cases"
      className="relative z-[1] bg-devin-primary-04 py-[var(--space-8xl)] text-devin-black"
    >
      <div className="devin-container">
        <div className="devin-grid mb-16">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <h2 id="home-use-cases__title" className="devin-h2 mb-4">
              Use cases
            </h2>
            <p className="max-w-2xl text-[var(--body-size)] text-devin-dark/80">
              Use Devin to plan and execute complex engineering tasks, from code migrations to on-call
              incident resolution.
            </p>
          </div>
        </div>

        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {useCaseCards.map((card) => (
            <article
              key={card.title}
              className={cn(
                "devin-card flex flex-col rounded-lg bg-devin-white p-6",
                card.wide && "md:col-span-2 lg:col-span-1",
              )}
            >
              <h3 className="devin-h3 mb-4 text-[clamp(1.125rem,1rem+0.5vw,1.5rem)]">{card.title}</h3>

              {card.bullets && (
                <ul className="mb-4 flex-1 space-y-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-devin-dark/80">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-devin-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {card.image && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={870}
                    height={650}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}

              {card.link && card.href && (
                <Link
                  href={card.href}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-devin-primary transition-opacity hover:opacity-80"
                >
                  {card.link}
                  <ChevronRightIcon className="rotate-[-90deg]" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
