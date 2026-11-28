import { portfolio } from "@/data/portfolio";

export default function Goals() {
    return (
        <section className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20">
        
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
                {portfolio.goals.label}
            </p>

            <div className="mt-5 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                <div>
                    <h2 className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#20231f]">
                        {portfolio.goals.title}
                    </h2>
    
                    <p className="mt-4 leading-7 text-[#656962]">
                        {portfolio.goals.description}
                    </p>
                </div>
    
                <div className="divide-y divide-[#deded7] border-y border-[#deded7] text-sm text-[#656962]">
                    {portfolio.goals.areas.map((area) => (
                        <div
                            key={area.title}
                            className="py-4 first:pt-0 last:pb-0"
                        >
                            <span className="font-semibold text-[#20231f]">
                                {area.title}
                            </span>
        
                            <p className="mt-1">
                                {area.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
    );
}