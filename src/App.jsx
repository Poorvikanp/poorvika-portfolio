
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Code2,
  BrainCircuit,
  Database,
  Sparkles,
  Menu,
  X,
  ExternalLink,
  Terminal,
  GraduationCap,
  BriefcaseBusiness,
  Layers3,
  Globe,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

const projects = [
  {
    number: "01",
    name: "ShopMind",
    type: "AGENTIC AI · FULL STACK",
    description:
      "An agentic e-commerce assistant using LangGraph, Groq and FAISS for intelligent product discovery and recommendations.",
    tech: ["LangGraph", "Groq", "FAISS", "FastAPI", "React"],
    color: "from-violet-500/20 to-blue-500/10",
    github: "",
    demo: "",
  },
  {
    number: "02",
    name: "YT Chatbot RAG",
    type: "GENERATIVE AI · RAG",
    description:
      "A YouTube question-answering application that processes video transcripts and uses semantic embeddings and vector search to answer questions.",
    tech: ["Python", "FAISS", "FastAPI", "React", "Groq"],
    color: "from-cyan-500/20 to-blue-500/10",
    github: "",
    demo: "",
  },
  {
    number: "03",
    name: "IncidentIntel",
    type: "AI · MACHINE LEARNING",
    description:
      "An automated incident post-mortem generation engine designed to reconstruct incident timelines and assist root-cause analysis.",
    tech: ["Python", "Kafka", "Scikit-learn", "FastAPI"],
    color: "from-orange-500/20 to-pink-500/10",
    github: "",
    demo: "",
  },
  {
    number: "04",
    name: "Dog Breed Identifier",
    type: "DEEP LEARNING · COMPUTER VISION",
    description:
      "A deep learning application that identifies dog breeds using MobileNetV2 transfer learning and Grad-CAM visualization.",
    tech: ["TensorFlow", "MobileNetV2", "Python", "FastAPI"],
    color: "from-emerald-500/20 to-teal-500/10",
    github: "",
    demo: "",
  },
];

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "Java", "C", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    items: [
      "TensorFlow",
      "Scikit-learn",
      "LangChain",
      "LangGraph",
      "RAG",
      "Sentence Transformers",
    ],
  },
  {
    title: "Development",
    icon: Terminal,
    items: ["React", "FastAPI", "Node.js", "Tailwind CSS", "REST APIs"],
  },
  {
    title: "Databases & Cloud",
    icon: Database,
    items: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "GCP"],
  },
];

function SectionHeading({ number, label, title, subtitle }) {
  return (
    <div className="mb-14">
      <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-violet-400">
        {number} / {label}
      </p>
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl leading-8 text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b14] text-white">

      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-bold tracking-tight">
            P<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-sm text-slate-400 transition hover:text-violet-300"
              >
                {name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-violet-400/40 px-5 py-2 text-sm transition hover:bg-violet-500/20 md:flex"
          >
            Let's Connect <ArrowUpRight size={16} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-6 md:hidden">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="text-slate-300"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </nav>

      
{/* HERO */}
<section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-32">

  {/* Background glow */}
  <div className="pointer-events-none absolute right-0 top-32 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[140px]" />
  <div className="pointer-events-none absolute bottom-10 left-[-150px] h-[350px] w-[350px] rounded-full bg-blue-600/15 blur-[130px]" />

  <div className="relative z-10 grid w-full items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

    {/* LEFT CONTENT */}
    <div className="max-w-3xl">

      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
        <Sparkles size={15} />
        Exploring AI. Building the Future.
      </div>

      <p className="mb-4 text-lg text-slate-400">
        Hello, I'm
      </p>

      <h1 className="text-6xl font-bold leading-tight tracking-tight sm:text-7xl lg:text-8xl">
        Poorvika
        <br />
        <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
          N P.
        </span>
      </h1>

      <h2 className="mt-8 text-xl font-medium text-slate-200 sm:text-2xl">
        AI/ML Engineer & Full-Stack Developer
      </h2>

      <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
        I build intelligent applications by combining Artificial
        Intelligence, Machine Learning and modern web technologies.
        Passionate about turning complex ideas into practical solutions.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a href="#projects"
          className="flex items-center gap-2 rounded-full bg-violet-500 px-7 py-3.5 font-semibold transition hover:bg-violet-400">
          Explore My Work <ArrowUpRight size={18} />
        </a>

        <a href="#contact"
          className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 transition hover:border-violet-400 hover:bg-white/5">
          Get In Touch <Mail size={17} />
        </a>
      </div>

      <div className="mt-14 flex items-center gap-5">
        <a href="https://github.com/Poorvikanp" target="_blank" rel="noreferrer"
          aria-label="GitHub" className="text-slate-400 transition hover:text-white">
          <FaGithub size={23} />
        </a>

        <a href="https://linkedin.com/in/poorvikanp2917/" target="_blank" rel="noreferrer"
          aria-label="LinkedIn" className="text-slate-400 transition hover:text-blue-400">
          <FaLinkedin size={23} />
        </a>

        <a href="mailto:your-poorvikanp245@gmail.com"
          aria-label="Email" className="text-slate-400 transition hover:text-violet-300">
          <Mail size={22} />
        </a>

        <span className="h-px w-16 bg-white/20" />

        <span className="text-xs tracking-widest text-slate-500">
          MYSURU, INDIA
        </span>
      </div>

    </div>

    {/* RIGHT PHOTO */}
    <div className="relative mx-auto w-full max-w-[370px]">

      <div className="absolute -inset-4 rounded-[35px] bg-gradient-to-br from-violet-500 via-blue-500 to-purple-600 opacity-30 blur-2xl" />

      <div className="relative overflow-hidden rounded-[30px] border border-violet-400/30 bg-[#151525] p-2 shadow-2xl shadow-violet-900/30">

        <img
          src="/images/profile.png"
          alt="Poorvika N P"
          className="h-[430px] w-full rounded-[24px] object-cover object-center sm:h-[500px]"
        />

      </div>

      <div className="absolute -bottom-5 -left-8 rounded-2xl border border-white/10 bg-[#151525]/95 px-5 py-4 shadow-xl backdrop-blur-xl">
        <p className="text-sm font-semibold text-white">
          AI/ML & Full Stack
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Building intelligent solutions
        </p>
      </div>

    </div>

  </div>
</section>


      {/* ABOUT */}
      <section
        id="about"
        className="border-t border-white/10 bg-[#0c101c] px-6 py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

          <div>
            <SectionHeading
              number="01"
              label="ABOUT ME"
              title={<>Curious mind.<br /><span className="text-slate-500">Creative builder.</span></>}
            />
          </div>

          <div>
            <p className="leading-8 text-slate-400">
              I'm a final-year Information Science Engineering student
              at Vidyavardhaka College of Engineering, Mysuru.
              I enjoy working on AI/ML applications, intelligent systems
              and full-stack development.
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              From building Retrieval-Augmented Generation applications
              to developing machine learning solutions, I enjoy learning
              new technologies and solving real-world problems.
            </p>

            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <GraduationCap className="text-violet-400" size={32} />
              <div>
                <p className="font-semibold">
                  B.E. Information Science Engineering
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Vidyavardhaka College of Engineering · 2023–2027
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-28">

        <SectionHeading
          number="02"
          label="TECH STACK"
          title="Tools I work with."
          subtitle="Technologies and tools I use to build, experiment and create."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.title}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <Icon className="mb-6 text-violet-400" size={30} />

                <h3 className="mb-5 text-xl font-semibold">
                  {skill.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="border-y border-white/10 bg-[#0c101c] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            number="03"
            label="SELECTED WORK"
            title={<>Things I've built<span className="text-violet-400">.</span></>}
            subtitle="A selection of projects I've explored and developed."
          />

          <div className="grid gap-6 md:grid-cols-2">

            {projects.map((project) => (
              <article
                key={project.number}
                className={`group rounded-2xl border border-white/10 bg-gradient-to-br ${project.color} p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40`}
              >

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    {project.number}
                  </span>
                  <ExternalLink
                    size={19}
                    className="text-slate-500 transition group-hover:text-violet-300"
                  />
                </div>

                <p className="mt-12 text-xs font-semibold tracking-[0.2em] text-violet-300">
                  {project.type}
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {project.name}
                </h3>

                <p className="mt-4 min-h-24 leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white"
                    >
                      Live Demo <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="mx-auto max-w-7xl px-6 py-28"
      >

        <SectionHeading
          number="04"
          label="EXPERIENCE"
          title="Where I've worked."
        />

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 sm:p-10">

          <div className="flex flex-col justify-between gap-5 sm:flex-row">

            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <BriefcaseBusiness size={25} />
              </div>

              <h3 className="text-2xl font-bold">
                Suprazo Technologies
              </h3>

              <p className="mt-2 text-violet-300">
                AI/ML Intern · R&D Team
              </p>
            </div>

            <span className="text-sm text-slate-500">
              June – September 2026
            </span>

          </div>

          <p className="mt-7 max-w-3xl leading-8 text-slate-400">
            Worked on a WhatsApp automation system involving AI-based
            message classification, confidence-based escalation,
            Google Sheets logging and scheduled PDF report generation.
          </p>

        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="border-y border-white/10 bg-[#0c101c] px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeading
            number="05"
            label="ACHIEVEMENTS"
            title="Milestones & recognition."
          />

          <div className="grid gap-5 sm:grid-cols-3">

            {[
              {
                title: "Infothon 5.0",
                description: "2nd Runner-Up · Hackathon 2026",
              },
              {
                title: "ECWoC 2025",
                description: "Open-source contributor",
              },
              {
                title: "Saviynt ISAA",
                description: "Certification",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 p-6 transition hover:border-violet-400/40"
              >
                <Sparkles className="mb-5 text-violet-400" size={27} />
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-[#080b14] px-6 py-28"
      >
        <div className="mx-auto max-w-5xl text-center">

          <p className="mb-5 text-sm tracking-[0.25em] text-violet-400">
            06 / CONTACT
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Have an idea?
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Let's build it.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-8 text-slate-400">
            I'm always interested in connecting with people,
            exploring opportunities and building meaningful projects.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-violet-500 px-8 py-4 font-semibold transition hover:bg-violet-400"
          >
            Say Hello <ArrowUpRight size={19} />
          </a>

          <div className="mt-16 flex justify-center gap-7">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-white"
            >
              <FaGithub size={23} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-blue-400"
            >
              <FaLinkedin size={23} />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Email"
              className="text-slate-400 hover:text-violet-300"
            >
              <Mail size={23} />
            </a>

          </div>

          <div className="mt-20 border-t border-white/10 pt-7 text-sm text-slate-500">
            © 2026 Poorvika N P. Built with React & Tailwind CSS.
          </div>

        </div>
      </section>

    </main>
  );
}

export default App;
