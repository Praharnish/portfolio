import { career } from "@/data/career";

export default function Career() {
    return (
        <section id="career" className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
            {career.label}
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#20231f] sm:text-4xl">
            {career.title}
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {career.items.map((item, index) => (
            <div
                key={item.title}
                className="border-t border-[#deded7] pt-5"
            >
                <div
                className="mb-5 text-xs font-medium uppercase tracking-[0.15em] text-[#ad4f37]"
                >
                {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-lg font-semibold text-[#20231f]">
                {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#656962]">
                {item.description}
                </p>
            </div>
            ))}
        </div>
        </section>
    );
}