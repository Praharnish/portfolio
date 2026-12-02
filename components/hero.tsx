import Image from "next/image";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import profileImage from "@/public/profile.jpg";

export default function Hero() {
    return (
        <section className="border-b border-[#deded7] pb-16 pt-8 md:pb-24 md:pt-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
                <div className="order-2 lg:order-1">
                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
                        {portfolio.hero.label}
                    </p>
                    <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#20231f] sm:text-5xl md:text-6xl lg:text-7xl">
                        {portfolio.hero.title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-[#656962] md:text-lg md:leading-8">
                        {portfolio.hero.description}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/projects"
                            className="inline-flex items-center rounded-lg bg-[#ad4f37] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#8f3e2b]"
                        >
                            Explore My Projects
                        </Link>
                        <a
                            href="#career"
                            className="inline-flex items-center px-2 py-3 text-sm font-medium text-[#20231f] underline decoration-[#ad4f37]/50 underline-offset-4 transition hover:text-[#ad4f37]"
                        >
                            My Career Journey
                        </a>
                    </div>

                    <div className="mt-12 grid max-w-2xl grid-cols-3 border-t border-[#deded7] pt-5">
                        {portfolio.stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="pr-3 sm:pr-6"
                        >
                            <div className="text-2xl font-semibold tracking-tight text-[#20231f] sm:text-3xl">
                                {stat.value}
                            </div>

                            <div className="mt-1 text-xs leading-5 text-[#656962] sm:text-sm">
                                {stat.label}
                            </div>
                        </div>
                        ))}
                    </div>
                </div>

                {/* PROFILE IMAGE */}
                <figure className="order-1 mx-auto w-full max-w-[30rem] lg:order-2 lg:ml-auto">
                    <div className="relative aspect-square overflow-hidden rounded-full bg-[#e7e5de]">
                        <Image
                            loading="eager"
                            src={profileImage}
                            alt="Portrait of Harnish Prajapati"
                            fill
                            sizes="(max-width: 768px) 90vw, 40vw"
                            className="object-cover object-center"
                        />
                    </div>
                </figure>
            </div>
        </section>
    );
}