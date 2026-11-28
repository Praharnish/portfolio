import { portfolio } from "@/data/portfolio";

export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-20">
      <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
            {about.label}
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#20231f] sm:text-4xl">
            {about.title}
          </h2>
        </header>

        <div className="space-y-5 text-base leading-8 text-[#555a54]">
          {about.intro.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="border-l-2 border-[#ad4f37] pl-5 text-[#20231f]">
            {about.closing.description}
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-t border-[#deded7] pt-8 sm:grid-cols-2">
        {about.cards.map((card) => (
          <article key={card.title} className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ad4f37]">
              {card.title}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[#20231f]">
              {card.subtitle}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#656962]">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
