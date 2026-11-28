import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="min-h-screen px-6 py-12 md:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/#projects"
            className="text-sm text-[#656962] transition hover:text-[#ad4f37]"
          >
            ← Back to projects
          </Link>
          <h1 className="mt-12 text-4xl font-semibold tracking-tight text-[#20231f] md:text-6xl">
            Project not found
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-[#656962]">
            The project you are looking for does not exist or may have been
            moved.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-8 md:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/#projects"
          className="text-sm text-[#656962] transition hover:text-[#ad4f37]"
        >
          ← Back to projects
        </Link>

        <header className="border-b border-[#deded7] pb-10 pt-16 md:pt-24">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ad4f37]">
              {project.category}
            </p>
            <span className="text-sm text-[#777b74]">{project.date}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#20231f] sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
        </header>

        {project.image && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-[#e7e5de]">
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        <section className="grid gap-8 border-b border-[#deded7] py-10 md:grid-cols-[0.55fr_1.45fr] md:gap-16 md:py-14">
          <h2 className="text-lg font-semibold text-[#20231f]">
            Project overview
          </h2>
          <ul className="space-y-4 text-base leading-8 text-[#555a54]">
            {project.description.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 border-b border-[#deded7] py-10 md:grid-cols-[0.55fr_1.45fr] md:gap-16 md:py-14">
          <h2 className="text-lg font-semibold text-[#20231f]">
            Key highlights
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="border-t border-[#deded7] py-3 text-sm leading-6 text-[#555a54]"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 border-b border-[#deded7] py-10 md:grid-cols-[0.55fr_1.45fr] md:gap-16 md:py-14">
          <h2 className="text-lg font-semibold text-[#20231f]">
            Technologies
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="text-sm text-[#656962]">
                {technology}
              </li>
            ))}
          </ul>
        </section>

        {(project.website || project.repository) && (
          <section className="grid gap-8 border-b border-[#deded7] py-10 md:grid-cols-[0.55fr_1.45fr] md:gap-16 md:py-14">
            <h2 className="text-lg font-semibold text-[#20231f]">Links</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#ad4f37] underline decoration-[#ad4f37]/40 underline-offset-4 hover:decoration-[#ad4f37]"
                >
                  Live project ↗
                </a>
              )}
              {project.repository && (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#ad4f37] underline decoration-[#ad4f37]/40 underline-offset-4 hover:decoration-[#ad4f37]"
                >
                  Source code ↗
                </a>
              )}
            </div>
          </section>
        )}

        <section className="grid gap-8 py-10 md:grid-cols-[0.55fr_1.45fr] md:gap-16 md:py-14">
          <h2 className="text-lg font-semibold text-[#20231f]">
            What this project demonstrates
          </h2>
          <div>
            <h3 className="text-xl font-semibold text-[#20231f]">
              {project.careerConnection.title}
            </h3>
            <p className="mt-3 leading-7 text-[#656962]">
              {project.careerConnection.description}
            </p>
          </div>
        </section>

        <div className="border-t border-[#deded7] py-8">
          <Link
            href="/projects"
            className="text-sm font-medium text-[#20231f] underline decoration-[#ad4f37]/50 underline-offset-4 transition hover:text-[#ad4f37]"
          >
            ← All projects
          </Link>
        </div>
      </div>
    </main>
  );
}
