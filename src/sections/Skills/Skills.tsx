
import type { IconType } from "react-icons";

import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiKotlin,
  SiHtml5,
SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiTensorflow,
  SiScikitlearn,
  SiNumpy,
  SiOpencv,
  SiGit,
  SiGithub,
  SiVscodium,
  SiPostman,
  SiAndroidstudio,
  SiVercel,
} from "react-icons/si";

import {
  FaCode,
  FaShieldHalved,
  FaDatabase,
  FaDesktop,
  FaPuzzlePiece,
} from "react-icons/fa6";

import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

type Skill = {
  name: string;
  icon: IconType;
  color?: string;
};

type SkillCategory = {
  title: string;
  icon: React.ElementType;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "C++", icon: SiCplusplus, color: "#659AD2" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", icon: FaDatabase, color: "#E58A45" },
      { name: "Kotlin", icon: SiKotlin, color: "#A97BFF" },
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E44D26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "REST APIs", icon: FaCode, color: "#E58A45" },
      { name: "JWT Authentication", icon: FaShieldHalved, color: "#D98242" },
    ],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "AI / Machine Learning",
    icon: BrainCircuit,
    skills: [
      { name: "TensorFlow Lite", icon: SiTensorflow, color: "#FF9A00" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "Audio Processing", icon: FaPuzzlePiece, color: "#D98242" },
    ],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: SiVscodium, color: "#007ACC" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Android Studio", icon: SiAndroidstudio, color: "#3DDC84" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
    ],
  },
  {
    title: "Core Computer Science",
    icon: BookOpen,
    skills: [
      { name: "Data Structures & Algorithms", icon: FaPuzzlePiece },
      { name: "OOP", icon: FaCode },
      { name: "DBMS", icon: FaDatabase },
      { name: "Operating Systems", icon: FaDesktop },
      { name: "Problem Solving", icon: FaPuzzlePiece },
    ],
  },
];

function SkillRow({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const CategoryIcon = category.icon;

  return (
    <div className="skill-category">
      <div className="skill-category-heading">
        <span className="skill-heading-line" />

        <div className="skill-heading-content">
          <CategoryIcon size={17} />
          <span>{category.title}</span>
        </div>

        <span className="skill-heading-line" />
      </div>

      <div className="skill-marquee">
        <div
          className={`skill-marquee-track ${
            index % 2 === 1 ? "skill-reverse" : ""
          }`}
        >
          {[0, 1].map((copy) => (
            <div
              className="skill-marquee-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {category.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div className="skill-item" key={skill.name}>
                    <Icon
                      className="skill-item-icon"
                      size={21}
                      color={skill.color || "#D98242"}
                    />

                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section relative scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-28"
    >
      <div className="skills-glow" />

      <div className="relative mx-auto max-w-[1450px]">
        <div className="skills-intro px-6 lg:px-12">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#D98242]">
            03 / TECHNICAL EXPERTISE
          </p>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Technologies I{" "}
                <span className="text-[#D98242]">work with.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#A9A9A9]">
                A growing collection of technologies and tools I use
                to learn, experiment and build meaningful applications.
              </p>
            </div>

            <div className="flex items-center gap-2 pb-2 text-sm text-[#BDBDBD]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D98242]" />
              Constantly learning & improving
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-12">
          {skillCategories.map((category, index) => (
            <SkillRow
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.08] px-6 pt-8 sm:flex-row sm:items-center lg:px-12">
          <p className="text-sm text-[#929292]">
            Skills represent my learning and project experience.
          </p>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#D98242]"
          >
            Explore my projects
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
