import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20"
    >
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
          Experience
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#20231f] sm:text-4xl">
          Growing through experience
        </h2>
        <p className="mt-3 leading-7 text-[#656962]">
          Every role has helped me develop new skills, take on greater
          responsibilities, and grow professionally.
        </p>
      </header>

      <div className="border-l border-[#d6b3a7]">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="relative ml-5 border-b border-[#deded7] py-7 first:pt-0 last:border-b-0 sm:ml-8 sm:py-9"
          >
            <span className="absolute -left-[25px] top-8 h-2.5 w-2.5 rounded-full border-2 border-[#ad4f37] bg-[#f5f4ef] sm:-left-[37px]" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-xl font-semibold tracking-tight text-[#20231f]">
                {item.role}
              </h3>
              <span className="text-sm text-[#656962]">{item.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-[#ad4f37]">
              {item.company}
              <span className="px-2 text-[#a2a59e]">/</span>
              <span className="font-normal text-[#656962]">
                {item.location}
              </span>
              <span className="px-2 text-[#a2a59e]">/</span>
              <span className="font-normal text-[#656962]">{item.type}</span>
            </p>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#555a54]">
              {item.description}
            </p>
            <ul className="mt-4 max-w-3xl space-y-2">
              {item.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex gap-3 text-sm leading-6 text-[#555a54]"
                >
                  <span className="text-[#ad4f37]" aria-hidden="true">
                    —
                  </span>
                  {achievement}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-6 text-[#777b74]">
              {item.technologies.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
