"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261218_054309_b09a4384-16cb-4fdf-86fe-cf74feff578e.mp4";

const projects = [
  [
    "Portfolio React Project",
    "/images/blog/blog-01.png",
    "md:col-span-7",
    "https://github.com/prnahav/Portfolio_React_Project",
    "Personal React portfolio showcasing a responsive, component-based web experience.",
  ],
  [
    "Coffee Shop Website",
    "/images/blog/blog-02.png",
    "md:col-span-5",
    "https://github.com/prnahav/coffee-shop-website",
    "A polished café website with an inviting, mobile-friendly storefront experience.",
  ],
  [
    "Barbershop Project",
    "/images/blog/blog-03.png",
    "md:col-span-5",
    "https://github.com/prnahav/barbershop-project",
    "A JavaScript portfolio project for a barbershop service and appointment experience.",
  ],
  [
    "Furniture Website",
    "/images/blog/blog-04.png",
    "md:col-span-7",
    "https://github.com/prnahav/furniture-website",
    "A responsive furniture storefront designed around clear product presentation.",
  ],
];

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const words = ["Design", "Create", "Inspire"];

  useEffect(() => {
    const started = performance.now();
    let frame = 0;
    let completed = false;
    const tick = (now: number) => {
      const progress = Math.min(100, Math.round(((now - started) / 2700) * 100));
      setCount(progress);
      if (progress < 100) {
        frame = requestAnimationFrame(tick);
      } else if (!completed) {
        completed = true;
        frame = 0;
        window.setTimeout(onComplete, 400);
      }
    };
    frame = requestAnimationFrame(tick);
    const fallback = window.setTimeout(onComplete, 3500);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
    };
  }, [onComplete]);

  useEffect(() => {
    const timer = window.setInterval(
      () => setWordIndex((current) => (current + 1) % words.length),
      900,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-[#0a0a0a]"
    >
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute left-8 top-8 text-xs uppercase tracking-[0.3em] text-white/50"
      >
        Portfolio
      </motion.p>
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[wordIndex]}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="font-serif text-4xl italic text-white/80 md:text-6xl lg:text-7xl"
          >
            {words[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="absolute bottom-12 right-8 font-serif text-6xl tabular-nums text-white md:text-8xl lg:text-9xl">
        {String(count).padStart(3, "0")}
      </div>
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/10">
        <div
          className="accent-gradient h-full origin-left shadow-[0_0_8px_rgba(99,102,241,.45)]"
          style={{ transform: `scaleX(${count / 100})` }}
        />
      </div>
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  emphasis,
  subtext,
  button,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  subtext: string;
  button: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      className="mb-10 flex items-end justify-between"
    >
      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-white/10" />
          <span className="text-xs uppercase tracking-[0.3em] text-white/50">{eyebrow}</span>
        </div>
        <h2 className="text-4xl font-semibold text-white md:text-6xl">
          {title} <em className="font-serif font-normal">{emphasis}</em>
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/50 md:text-base">{subtext}</p>
      </div>
      <a
        href="#work"
        className="gradient-hover hidden rounded-full border border-white/10 px-5 py-3 text-sm text-white md:inline-flex"
      >
        {button} <span className="ml-3">↗</span>
      </a>
    </motion.div>
  );
}

export default function Landing() {
  const [isLoading, setIsLoading] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Systems Specialist", "Network Administrator", "Technical Leader", "Aegis Technician"];
  const completeLoading = useCallback(() => setIsLoading(false), []);

  useEffect(() => {
    const fallback = window.setTimeout(() => setIsLoading(false), 3500);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      2000,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const timeline = gsap.timeline({ ease: "power3.out" });
    timeline
      .from(".name-reveal", { opacity: 0, y: 50, duration: 1.2, delay: 0.1 })
      .from(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20, duration: 1, stagger: 0.1, delay: 0.3 },
        "-=1",
      );

    return () => {
      timeline.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isLoading]);

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen onComplete={completeLoading} />}</AnimatePresence>

      <main>
        <section id="home" className="relative h-screen min-h-[680px] overflow-hidden">
          <video
            src={VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-0 h-48 w-full bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-white/50">Collection &apos;26</p>
            <h1 className="name-reveal mb-6 font-serif text-6xl italic leading-[0.9] tracking-tight text-white md:text-8xl lg:text-9xl">
              Pauline Nahavandi
            </h1>
            <p className="mb-4 text-sm text-white/70 md:text-base">
              {" "}
              <AnimatePresence mode="wait">
                <span key={roleIndex} className="animate-role-fade-in inline-block font-serif italic text-white">
                  {roles[roleIndex]}
                </span>
              </AnimatePresence>{" "}
              lives in Virginia Beach.
            </p>
            <p className="mb-12 max-w-md text-sm text-white/50 md:text-base">
              Fire Controlman (Aegis), network administrator, and work center supervisor focused on secure systems, reliable operations, and technical leadership.
            </p>
            <div className="flex gap-4">
              <a href="#work" className="rounded-full bg-white px-7 py-3.5 text-sm text-black transition hover:scale-105">
                See Works
              </a>
              <a href="mailto:prnahavandi@gmail.com" className="rounded-full border-2 border-white/10 bg-[#0a0a0a] px-7 py-3.5 text-sm text-white transition hover:scale-105">
                Reach out...
              </a>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">Scroll</span>
            <span className="h-10 w-px overflow-hidden bg-white/10">
              <span className="animate-scroll-down block h-full w-full bg-white" />
            </span>
          </div>
        </section>

        <section id="work" className="bg-[#0a0a0a] py-12 md:py-16">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
            <SectionHeader eyebrow="Selected Work" title="Featured" emphasis="projects" subtext="A selection of projects I've worked on, from concept to launch." button="View all work" />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
              {projects.map(([title, image, span, link, description]) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`${span} group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#141414]`}
                >
                  <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="halftone absolute inset-0 opacity-20" />
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${title} on GitHub`}
                    className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 backdrop-blur-lg transition-opacity group-hover:opacity-100 focus:opacity-100"
                  >
                    <span className="rounded-full bg-white px-5 py-3 text-sm text-black">
                      View — <em className="font-serif">{title}</em>
                    </span>
                  </a>
                  <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                    <p className="text-sm leading-6 text-white/85">{description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="bg-[#0a0a0a] py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="mb-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-indigo-500" />
                  <span className="text-xs uppercase tracking-[0.3em] text-white/50">Experience</span>
                </div>
                <h2 className="max-w-3xl text-4xl font-semibold text-white md:text-6xl">
                  Systems expertise built through <em className="font-serif font-normal text-indigo-300">real-world operations.</em>
                </h2>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
                <article className="rounded-3xl border border-white/10 bg-[#141414] p-6 md:p-8">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-indigo-300">United States Navy · 2020–2026</p>
                  <h3 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
                    Fire Controlman (Aegis) &amp; Work Center Supervisor
                  </h3>
                  <p className="mb-6 max-w-3xl leading-7 text-white/60">
                    Led secure DoD network and mission-system operations for an approximately five-person technical team. Managed installation quality, inventory, user support, training, maintenance, and readiness across complex Aegis environments.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      ["400+", "Red Hat Linux systems administered"],
                      ["40+", "Major Aegis equipment items managed"],
                      ["300+", "Hours of Aegis Ashore maintenance"],
                      ["16", "Console and system-level casualties restored"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-2xl border border-indigo-400/20 bg-indigo-500/5 p-5">
                        <p className="font-serif text-4xl italic text-indigo-300">{value}</p>
                        <p className="mt-2 text-sm text-white/55">{label}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <aside className="rounded-3xl border border-white/10 bg-[#141414] p-6 md:p-8">
                  <p className="mb-5 text-xs uppercase tracking-[0.2em] text-indigo-300">Clearance &amp; strengths</p>
                  <ul className="space-y-4 text-sm leading-6 text-white/65">
                    <li className="border-b border-white/10 pb-4"><strong className="text-white">DoD Secret clearance</strong></li>
                    <li className="border-b border-white/10 pb-4">Aegis ACN Baseline 9C network administration</li>
                    <li className="border-b border-white/10 pb-4">Cisco and Mellanox switching and routing</li>
                    <li className="border-b border-white/10 pb-4">Linux, Unix, Windows, and virtualized systems</li>
                    <li>System safety, quality control, and technical instruction</li>
                  </ul>
                </aside>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-[#141414] p-6">
                  <p className="mb-4 text-xs uppercase tracking-[0.2em] text-indigo-300">Education</p>
                  <h3 className="mb-2 text-lg font-semibold text-white">Bachelor of Applied Science</h3>
                  <p className="text-sm leading-6 text-white/55">Technical Management · American Military University · In progress, expected 2028</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#141414] p-6">
                  <p className="mb-4 text-xs uppercase tracking-[0.2em] text-indigo-300">Certifications</p>
                  <h3 className="mb-2 text-lg font-semibold text-white">CompTIA</h3>
                  <p className="text-sm leading-6 text-white/55">Network+ and Security+ · Previously held; recertification in progress</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#141414] p-6">
                  <p className="mb-4 text-xs uppercase tracking-[0.2em] text-indigo-300">Specialized training</p>
                  <h3 className="mb-2 text-lg font-semibold text-white">Aegis &amp; Combat Systems</h3>
                  <p className="text-sm leading-6 text-white/55">ACNT Baseline 9C, Aegis Ashore, AWTT, CEC, and Navy safety qualifications</p>
                </div>
              </div>

              <div className="mt-12 flex flex-col items-center justify-between gap-8 rounded-3xl border border-indigo-400/20 bg-indigo-500/[0.07] px-6 py-8 text-center md:flex-row md:text-left">
                <div>
                  <p className="font-serif text-6xl italic text-indigo-300 md:text-7xl">10+</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/50">Years of IT Experience</p>
                </div>
                <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base">
                  Experienced with secure LANs, IBM/Themis blade servers, fiber distribution, Active Directory, Windows Server, thin-client consoles, software patching, technical documentation, and component-level troubleshooting.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="relative overflow-hidden bg-[#0a0a0a] pb-8 pt-16 md:pb-12 md:pt-20">
          <video src={VIDEO} muted loop autoPlay playsInline className="absolute inset-0 h-full w-full scale-y-[-1] object-cover" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
            <div className="marquee mb-16 overflow-hidden whitespace-nowrap text-7xl font-serif italic text-white/15 md:text-9xl">
              <div className="marquee-track inline-block">
                {"BUILDING THE FUTURE • ".repeat(10)}
              </div>
            </div>
            <div className="mb-16 text-center">
              <a href="mailto:prnahavandi@gmail.com" className="gradient-hover inline-flex rounded-full border border-white/20 px-8 py-4 text-lg text-white">
                prnahavandi@gmail.com ↗
              </a>
            </div>
            <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-7 sm:flex-row">
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.linkedin.com/in/pauline-n-72674378/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-indigo-500 hover:shadow-[0_10px_30px_rgba(99,102,241,.28)]"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://github.com/prnahav"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-indigo-500 hover:shadow-[0_10px_30px_rgba(99,102,241,.28)]"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="flex items-center gap-2 text-sm text-white/60">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Available for projects
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
