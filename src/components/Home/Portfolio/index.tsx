const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "Tailwind CSS",
  "Git",
  "Responsive Design",
];

const projects = [
  {
    title: "Portfolio React Project",
    description:
      "A responsive personal portfolio built with React and modern web technologies.",
    tech: ["React", "Next.js", "TypeScript"],
    link: "https://github.com/prnahav/Portfolio_React_Project",
  },
];

export default function Portfolio() {
  return (
    <>
      <section id="about" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="portfolio-portrait flex aspect-square max-h-[420px] items-center justify-center rounded-3xl text-center">
              <div>
                <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.3em] text-purple">
                  Portfolio
                </span>
                <span className="text-7xl font-extrabold text-white">RN</span>
              </div>
            </div>
            <div>
              <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.2em] text-purple">
                About me
              </span>
              <h2 className="mb-5 text-3xl font-extrabold text-white sm:text-4xl">
                I build thoughtful, accessible digital experiences.
              </h2>
              <p className="mb-5 max-w-[680px] text-lg leading-8">
                I am a frontend developer focused on creating responsive,
                user-friendly websites. My work combines clean code, polished
                interfaces, and an attention to accessibility and performance.
              </p>
              <p className="max-w-[680px] text-lg leading-8">
                I enjoy turning ideas into practical products and continuously
                learning new tools to improve the people-facing side of the web.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
          <div className="mb-10">
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-purple">
              Skills
            </span>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Tools and technologies
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="portfolio-card rounded-2xl px-5 py-6 text-center font-semibold text-white"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
          <div className="mb-10">
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-purple">
              Projects
            </span>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Selected work
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="portfolio-card flex flex-col rounded-3xl p-7 sm:p-9"
              >
                <h3 className="mb-4 text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mb-6 leading-7">{project.description}</p>
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-purple/40 px-3 py-1 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex w-fit items-center rounded-lg bg-purple px-5 py-3 font-semibold text-white transition hover:bg-purple-dark"
                >
                  View on GitHub
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
        <div className="portfolio-cta mx-auto max-w-[1170px] rounded-3xl px-6 py-16 text-center sm:px-10">
          <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-purple">
            Contact
          </span>
          <h2 className="mb-5 text-3xl font-extrabold text-white sm:text-4xl">
            Let&apos;s build something great.
          </h2>
          <p className="mx-auto mb-8 max-w-[600px] text-lg">
            Interested in working together or learning more about my experience?
            I&apos;d be happy to connect.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:prnahavandi@gmail.com"
              className="rounded-lg bg-purple px-6 py-3 font-semibold text-white transition hover:bg-purple-dark"
            >
              Send an email
            </a>
            <a
              href="https://github.com/prnahav"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-purple px-6 py-3 font-semibold text-purple transition hover:bg-purple hover:text-white"
            >
              GitHub profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
