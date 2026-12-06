import { Bot, BrainCircuit, Database, Network, ShieldCheck } from "lucide-react";

// Skill tiles, ordered by relevance (backend/AI first, .NET last), no
// categories or self-assigned levels. The projects above carry the proof of depth.
// `icons` are brand logos in /public/skills; `Icon` is a lucide icon for
// skills without a single logo. Logos listed in `invert` are black, so they
// flip in dark mode.
const skills = [
  { name: "Java", icons: ["java"] },
  { name: "Spring Boot", icons: ["spring"] },
  { name: "REST API Design", Icon: Network, color: "#8B5CF6" },
  { name: "PostgreSQL", icons: ["postgresql"] },
  { name: "JWT / OAuth2 Auth", Icon: ShieldCheck, color: "#3B82F6" },
  { name: "Stripe Integration", icons: ["stripe"] },
  { name: "Python", icons: ["python"] },
  { name: "LLM Integration (LangChain4j)", Icon: Bot, color: "#06B6D4" },
  { name: "Machine Learning", Icon: BrainCircuit, color: "#A855F7" },
  { name: "Computer Vision (OpenCV, YOLO)", icons: ["opencv"] },
  { name: "CUDA / GPU Programming", icons: ["nvidia"] },
  { name: "C++", icons: ["cplusplus"] },
  { name: "JavaScript", icons: ["javascript"] },
  { name: "TypeScript", icons: ["typescript"] },
  { name: "React", icons: ["react"] },
  { name: "Next.js", icons: ["nextjs"] },
  { name: "Tailwind CSS", icons: ["tailwindcss"] },
  { name: "HTML & CSS", icons: ["html5", "css3"] },
  { name: "SQL", Icon: Database, color: "#2563EB" },
  { name: "Docker", icons: ["docker"] },
  { name: "CI/CD (GitHub Actions)", icons: ["githubactions"] },
  { name: "Linux / VPS / Nginx", icons: ["linux", "nginx"] },
  { name: "Cloud Storage (S3 / Cloudflare R2)", icons: ["cloudflare"] },
  { name: "Git & GitHub", icons: ["git", "github"] },
  { name: "ASP.NET Core MVC", icons: ["dotnetcore"] },
];

const invert = new Set(["nextjs", "github"]);

const SkillIcon = ({ skill }) => {
  if (skill.Icon) {
    const { Icon, color } = skill;
    return <Icon size={44} strokeWidth={1.6} style={{ color }} aria-hidden="true" />;
  }
  const size = skill.icons.length > 1 ? "h-10 w-10" : "h-12 w-12";
  return (
    <div className="flex items-center gap-2">
      {skill.icons.map((icon) => (
        <img
          key={icon}
          src={`/skills/${icon}.svg`}
          alt=""
          loading="lazy"
          className={`${size} object-contain ${invert.has(icon) ? "[.dark_&]:invert" : ""}`}
        />
      ))}
    </div>
  );
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          The tools and technologies I build with day to day.
        </p>

        <ul className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="group w-[calc(50%-0.5rem)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-4rem)/5)] flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card px-3 py-5 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_24px_hsl(var(--primary)/0.25)]"
            >
              <div className="flex h-14 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <SkillIcon skill={skill} />
              </div>
              <span className="text-sm font-medium leading-snug text-foreground">
                {skill.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
