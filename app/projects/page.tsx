import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen px-6 pb-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-block pt-8 text-sm text-[#656962] transition hover:text-[#ad4f37]"
        >
          ← Back to home
        </Link>

        <header className="max-w-3xl border-b border-[#deded7] pb-10 pt-16 md:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
            Selected work
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#20231f] sm:text-5xl md:text-6xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-[#656962]">
            A selection of applications and experiments across web development,
            APIs, databases, and game development.
          </p>
          <p className="mt-4 text-sm text-[#777b74]">
            {projects.length} projects
          </p>
        </header>

        <div className="mx-auto max-w-5xl">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group grid gap-6 border-b border-[#deded7] py-8 transition hover:border-[#ad4f37] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center sm:gap-10 sm:py-10"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e7e5de]">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.16em] text-[#656962]">
                    {project.category}
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#ad4f37]">
                  {project.category}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h2 className="text-xl font-semibold tracking-tight text-[#20231f] sm:text-2xl">
                    {project.title}
                  </h2>
                  {project.date && (
                    <span className="shrink-0 text-xs text-[#777b74]">
                      {project.date}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-7 text-[#656962]">
                  {project.summary}
                </p>
                <p className="mt-5 text-sm font-medium text-[#20231f]">
                  View project <span aria-hidden="true">↗</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
