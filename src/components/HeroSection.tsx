import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home-hero" className="relative flex min-h-screen flex-col overflow-hidden text-devin-black">
      <div className="devin-container flex flex-1 flex-col justify-center pb-[calc(45px*1.9)] pt-32">
        <div className="devin-grid">
          <div className="col-span-12 flex flex-col items-center text-center lg:col-span-10 lg:col-start-2">
            <div className="mb-6 inline-flex items-center rounded-full border border-devin-primary-04 bg-devin-white/80 px-4 py-1.5 text-sm text-devin-gray backdrop-blur-sm">
              Introducing Devin, the AI software engineer
            </div>

            <h1 id="home-hero__title" className="devin-h1 max-w-4xl text-devin-black">
              Devin, the AI
              <span className="devin-text-accent"> software engineer</span>
            </h1>
          </div>
        </div>

        <div className="devin-grid mt-12">
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/assets/images/home-hero/hero_new.webp"
                alt="Devin, the AI software engineer"
                width={2600}
                height={1500}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
