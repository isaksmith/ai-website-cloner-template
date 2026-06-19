import Image from "next/image";
import { bentoItems } from "@/data/home-content";

export function LearnWorkTogetherSection() {
  return (
    <section
      id="home-bento"
      className="relative z-[1] bg-devin-bento-dark py-[calc(var(--space-8xl)*1.2)] text-devin-primary-04"
    >
      <div className="devin-container">
        <div className="devin-grid mb-16">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <h2 id="home-bento__title" className="devin-h2 mb-4 whitespace-pre-line">
              Learn & work
              <span className="devin-text-accent"> together</span>
            </h2>
            <p className="max-w-xl text-[var(--body-size)] text-devin-gray-light">
              Devin is built for engineering teams with complex, multi-repo projects.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {bentoItems.map((item, index) => (
            <article
              key={item.title}
              className="devin-grid items-center gap-8 rounded-2xl bg-devin-gray-dark/50 p-6 lg:p-10"
            >
              <div
                className={`col-span-12 flex flex-col gap-4 lg:col-span-5 ${index % 2 === 1 ? "lg:order-2 lg:col-start-8" : "lg:col-start-1"}`}
              >
                <h3 className="devin-h3 text-devin-white">{item.title}</h3>
                {item.description && (
                  <p className="text-[var(--body-size)] leading-relaxed text-devin-gray-light">
                    {item.description}
                  </p>
                )}
              </div>

              <div
                className={`relative col-span-12 lg:col-span-6 ${index % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}
              >
                <div className="relative overflow-hidden rounded-xl">
                  {item.screenshot && (
                    <Image
                      src={item.screenshot}
                      alt={item.title}
                      width={1288}
                      height={900}
                      className="h-auto w-full rounded-xl"
                    />
                  )}
                  <div className="absolute left-0 top-0 hidden h-full w-16 lg:block">
                    <Image
                      src={item.image}
                      alt=""
                      width={266}
                      height={540}
                      className="h-full w-auto object-contain"
                      aria-hidden
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
