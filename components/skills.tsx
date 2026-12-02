"use client";

import {
  Code2,
  Monitor,
  Server,
  Database,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { SkillCategoryIcon } from "@/types/skills";
import { skills } from "@/data/skills";

const categoryIcons: Record<SkillCategoryIcon, LucideIcon> = {
  code: Code2,
  monitor: Monitor,
  server: Server,
  database: Database,
  tools: Wrench,
  mobile: Smartphone,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
          {skills.label}
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#20231f] sm:text-4xl">
          {skills.title}
        </h2>

        <p className="mt-3 max-w-2xl text-base leading-7 text-[#656962] sm:text-lg">
          {skills.description}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
        {skills.categories.map((category) => {
          const Icon = categoryIcons[category.icon];

          return (
            <div
              key={category.id}
              className="h-full border-t border-[#deded7] py-6"
            >
              <div className="flex items-start gap-4">
                <span
                  className="flex h-10 w-10 shrink-0 rounded-lg items-center justify-center border"
                  style={{
                    color: category.accentColor,
                    borderColor: `${category.accentColor}80`,
                    backgroundColor: `${category.accentColor}18`,
                  }}
                >
                  <Icon size={23} aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#20231f]">
                      {category.name}
                    </h3>

                    <span className="text-xs text-[#81857e]">
                      {category.skills.length} technologies
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-6 text-[#656962]">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="border border-[#deded7] rounded-lg px-2.5 py-1 text-xs font-medium text-[#555a54]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
