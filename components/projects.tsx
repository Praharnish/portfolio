import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {

    return(
        <section id="projects" className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
                Projects
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#20231f] sm:text-4xl">
                Things I’ve built
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-[#656962]">
                A selection of projects that represent my experience with
                full-stack development, APIs, databases, authentication,
                application design, and modern frontend technologies.
            </p>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
                {projects.slice(0, 3).map((project) => (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="group overflow-hidden border-b border-[#deded7] pb-6 transition hover:border-[#ad4f37]"
                    >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#e7e5de]">
                            {project.image ? (
                                <Image
                                loading="eager"
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                                />
                            ) : (
                                <div
                                className="flex h-full items-center justify-center bg-[#e7e5de]"
                                >
                                    <div className="text-center">
                                        <p className="px-6 text-center text-sm font-medium uppercase tracking-[0.16em] text-[#656962]">
                                            {project.category}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="pt-5">
                            <div className="flex items-start justify-between gap-4">
                                <h3 className="text-lg font-semibold text-[#20231f]">
                                    {project.title}
                                </h3>

                                <span className="shrink-0 text-xs text-[#777b74]">
                                    {project.date}
                                </span>
                            </div>

                            <p className="mt-2 text-xs font-medium uppercase tracking-[0.1em] text-[#ad4f37]">
                                {project.category}
                            </p>

                            <p className="mt-3 text-sm leading-7 text-[#656962]">
                                {project.summary}
                            </p>
                            
                            <div className="mt-5 text-sm font-medium text-[#20231f]">
                                View project <span aria-hidden="true">↗</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="mt-8 flex justify-center">
                <Link
                    href="/projects"
                    className="border border-[#b8b9b2] rounded-lg px-5 py-3 text-sm font-medium text-[#20231f] transition hover:border-[#ad4f37] hover:text-[#ad4f37]"
                >
                    View All Projects →
                </Link>
            </div>
        </section>
    );
}