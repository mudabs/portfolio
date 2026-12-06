import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 9,
    title: "SourceTour",
    description:
      "Turns any GitHub repository into an interactive architecture diagram. Paste a repo URL and SourceTour reads its file tree, README and sampled source with OpenAI, then draws the main components and how they connect, with an explanation of the system. Each component links straight to its code. Supports private repositories with your own token and exports to PNG or Mermaid. Built on the open-source GitDiagram (MIT).",
    image: "/projects/sourcetour.jpg",
    tags: ["Next.js", "TypeScript", "OpenAI", "Mermaid", "Cloudflare R2", "Redis"],
    demoUrl: "https://sourcetour.vercel.app/",
    githubUrl: "https://github.com/mudabs/SourceTour",
  },
  {
    id: 8,
    title: "Mchengeti Security Services",
    description:
      "A client website for a private security company in Zvishavane, Zimbabwe. A scroll-driven hero turns a guard through 33 pre-decoded frames drawn to canvas with eased, cross-faded playback beside a Three.js glass shield. Includes service detail dialogs, coverage and testimonials, tap-to-call and WhatsApp links, and an enquiry form that emails the control room through Resend. Fully responsive, with a dedicated portrait-tablet layout and reduced-motion support.",
    image: "/projects/mchengeti.jpg",
    tags: ["Next.js", "React", "Three.js", "Canvas", "Resend", "Vercel"],
    demoUrl: "https://mchengeti.vercel.app",
    githubUrl: "https://github.com/mudabs/mchengeti",
  },
  {
    id: 7,
    title: "AgentShield",
    description:
      "Gives an AI agent a wallet, not a blank cheque. The agent's funds sit in a Solidity vault on Monad Testnet that enforces the owner's rules on every payment: approved recipients only, per-payment and daily limits, instant pause, and a public receipt for each transaction. Includes plain-language payments via LLMs, EIP-712 signed mandates, an x402 guard for API payments, a public \"Break the Agent\" arena, and an MCP server for Claude, Cursor and VS Code. Built for the Monad Metropolis Hackathon.",
    image: "/projects/agentshield.png",
    tags: ["Solidity", "Monad", "Next.js", "wagmi + viem", "MCP", "Hardhat"],
    demoUrl: "https://agentshield.munashemudabura.com",
    githubUrl: "https://github.com/mudabs/AgentShield",
  },
  {
    id: 6,
    title: "Proctor",
    description:
      "A Dockerized Flask and Gunicorn online proctoring platform that analyzes browser webcam frames server-side with YOLOv8, a custom liveness model, MediaPipe Face Mesh, OpenCV head-pose estimation, dlib landmarks, and face-recognition embeddings. Detects face presence, multiple people, cellphones, head direction, liveness, mouth movement, and optional student identity.",
    image: "/projects/proctor.png",
    tags: ["Flask", "YOLOv8", "OpenCV", "MediaPipe", "Docker"],
    demoUrl: "https://proctor.munashemudabura.com",
    githubUrl: "https://github.com/mudabs/Proctor",
  },
  {
    id: 5,
    title: "EventShare",
    description:
      "A production-grade SaaS for collaborative event media. Hosts create an event room; guests join by QR or link (no app, no account) and upload photos and videos to one shared gallery. Next.js frontend, Spring Boot API with in-process media processing (thumbnails and video posters), direct-to-R2 presigned uploads, Clerk auth, Stripe billing, host moderation, and a single-VPS Docker deployment.",
    image: "/projects/eventshare.svg",
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "Cloudflare R2", "Clerk", "Docker"],
    demoUrl: "https://eventshare.munashemudabura.com/",
    githubUrl: "https://github.com/mudabs/EventShare",
  },
  {
    id: 2,
    title: "Scribe Inventory Management",
    description:
      "Interactive inventory management system with real-time tracking and analytics.",
    image: "/projects/scribe.jpg",
    tags: [
      "ASP.NET Core MVC 9",
      "Razor",
      "jQuery",
      "Entity Framework Core",
      "SQL Server",
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/mudabs/Scribe",
  },
  {
    id: 3,
    title: "Smartcart",
    description:
      "A full-stack e-commerce system with a React storefront, Spring Boot API, role-based admin and seller dashboards, Stripe-powered checkout, Dockerized deployment, and a LangChain4j-powered shopping assistant for product discovery and support.",
    image: "/projects/smartcart.png",
    tags: ["React 19", "Spring Boot", "PostgreSQL", "Stripe", "Docker", "LangChain4j"],
    demoUrl: "https://smartcart.munashemudabura.com/",
    githubUrl: "https://github.com/mudabs/Ecommerce-Frontend.git",
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description:
      "A modern and responsive personal portfolio built using React and Tailwind CSS to showcase my skills, projects, and contact information.",
    image: "/projects/portfolio.png",
    tags: ["React", "JavaScript", "TailwindCSS"],
    demoUrl: "http://munashemudabura.com/",
    githubUrl: "https://github.com/mudabs/portfolio/",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/mudabs"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
