"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { integrationSlides, integrationTools } from "@/data/home-content";
import { cn } from "@/lib/utils";

export function IntegrationsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % integrationSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home-integration"
      className="relative overflow-hidden pt-[var(--space-8xl)] text-devin-black"
    >
      <div className="devin-container mb-12">
        <h2 id="home-integration__title" className="devin-h2 whitespace-pre-line text-center">
          Able to work{"\n"}with <span className="devin-text-accent">hundreds of tools</span>
        </h2>
      </div>

      <div className="relative mb-16 overflow-hidden py-8">
        <div className="flex animate-marquee gap-3 whitespace-nowrap">
          {[...integrationTools, ...integrationTools].map((tool, i) => (
            <div
              key={`${tool}-${i}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-devin-card-bg px-5 py-3"
            >
              <span className="text-xs uppercase tracking-wider text-devin-gray">Build together with</span>
              <span className="text-sm font-medium">{tool}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="devin-container pb-[var(--space-8xl)]">
        <div className="relative mx-auto max-w-4xl">
          {integrationSlides.map((slide, index) => (
            <div
              key={slide.title}
              className={cn(
                "transition-opacity duration-700",
                index === activeSlide
                  ? "relative opacity-100"
                  : "pointer-events-none absolute inset-0 opacity-0",
              )}
            >
              <div className="overflow-hidden rounded-2xl bg-devin-card-bg">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  width={1636}
                  height={756}
                  className="h-auto w-full"
                />
                <div className="p-8">
                  <h4 className="mb-2 text-xl font-medium">{slide.title}</h4>
                  <p className="text-[var(--body-size)] leading-relaxed text-devin-dark/80">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-6 flex justify-center gap-2">
            {integrationSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show ${slide.title} integration`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === activeSlide ? "w-8 bg-devin-primary" : "w-2 bg-devin-gray-light",
                )}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
