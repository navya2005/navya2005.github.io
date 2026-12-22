"use client";

import { useState, useEffect } from "react";

type Project = {
  title: string;
  images: string[];
  description: string;
  tags: string;
  links?: {
    label: string;
    url: string;
  }[];
};

const projects: Project[] = [
  {
    title: "Marine Energy",
    images: [
      "/projects/Marine1.png",
      // "/projects/marine-energy-2.jpg",
    ],
    description:
      "Competed in the U.S. Department of Energy's Marine Energy Collegiate Competition (MECC). Worked on component selection and PCB design for a marine energy generator.",
    tags: "Electrical Engineering · Embedded Systems", //using altium lt spice
  },
  {
    title: "EcoCAR Perception",
    images: [
      //"/projects/ecocar-perception-1.jpg",
      // "/projects/ecocar-perception-2.jpg",
    ],
    description:
      "Worked on perception systems for an autonomous vehicle.",
    tags: "Computer Vision · Python · ROS · Autonomous Vehicles",
  },
  {
    title: "Autonomous Gimbal",
    images: [
      "/projects/Gimbal1.png",
      "/projects/Gimbal2.png",
    ],
      // "/projects/autonomous-gimbal-2.jpg",
    ],
    description:
      "Led a team in developing an autonomous camera gimbal that tracks a target and adjusts its orientation in real time. The system integrates sensing, motor control, and embedded software.",

    tags: "ESP32 · Embedded Systems · Computer Vision · Motor Control",
  },
  {
    title: "Robotic Arm Teleoperation System",
    images: [
      "/projects/RobArm0.jpg",
      "/projects/RobArm1.png",
    ],
    description:
      "Developed a vision-based robotic arm control system that tracks human hand and arm movements in real time. Used MediaPipe for hand landmark detection and translated detected gestures and joint positions into robotic arm control commands.",
    tags: "Python · MediaPipe · Computer Vision · Robotics",
  },
  {
    title: "Snake",
    description:
      "An embedded Snake game built using an ATmega328P, featuring joystick controls, an LED matrix display, and real-time game logic.",
    tags: "C++ · Embedded Systems · Arduino",
    images: [
      "/projects/Snake1.png",
    ],
    links: [
      {
        label: "Demo Video",
        url: "https://youtu.be/iaPwcY_vdJc"
      },
    ],
  },
  {
    title: "Chess",
    images: [
      "/projects/Chess1.png",
      // "/projects/chess-2.jpg",
    ],
    description:
      "Designed and implemented an object-oriented chess engine in C++. Developed class hierarchies for piece-specific behavior, board generation, move validation, and game rules. Wrote unit tests to validate piece behavior and ensure game correctness.",
    tags: "C++ · Git · GoogleTest",
  },
];

// TODO: replace these placeholders with your real experience

const experiences = [
  {
    role: "Research Intern",
    org: "UCR Vision and Learning Group",
    dates: "March 2026 – Present",
    bullets: [
      "Developing a text-to-video retrieval system that matches natural language queries with relevant video segments.",
      "Evaluating retrieval performance using standard evaluation metrics.",
    ],
  },
  {
    role: "Project Lead",
    org: "ACM, University of California, Riverside",
    dates: "August 2026 – Present",
    bullets: [
      "Leading development of an ESP32-based surveillance camera with real-time object detection capabilities.",
      "Coordinating embedded software development, hardware integration, and testing to improve detection performance and system reliability.",
    ],
  },
    {
      role: "Board Member",
      org: "Association for Computing Machinery (ACM), UCR",
      dates: "August 2026 – Present",
      bullets: [
        "Contribute to marketing and outreach initiatives to promote ACM programs, events, and student opportunities.",
        "Support fundraising efforts through donor outreach, promotional campaigns, and university-wide giving initiatives.",
        "Coordinate the planning and organization of student events, workshops, and networking opportunities.",
      ],
    }, 
];


/* Photo slideshow inside a single project */
function ProjectImages({ title, images }: { title: string; images: string[] }) {
  const [i, setI] = useState(0);
  const total = images.length;
  const multiple = total > 1;

  const prev = () => setI((n) => (n - 1 + total) % total);
  const next = () => setI((n) => (n + 1) % total);

  return (
    <div className="relative overflow-hidden bg-zinc-100">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {images.map((src, n) => (
          <img
            key={src}
            src={src}
            alt={`${title} photo ${n + 1} of ${total}`}
            className="h-[450px] w-full shrink-0 object-cover"
          />
        ))}
      </div>

      {multiple && (
        <>
          <button
            onClick={prev}
            aria-label={`Previous ${title} photo`}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-lg transition hover:bg-white"
          >
            ←
          </button>

          <button
            onClick={next}
            aria-label={`Next ${title} photo`}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-lg transition hover:bg-white"
          >
            →
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((src, n) => (
              <button
                key={src}
                onClick={() => setI(n)}
                aria-label={`Show ${title} photo ${n + 1}`}
                className={`h-1.5 w-1.5 rounded-full transition ${
                  n === i ? "bg-white" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* Carousel that moves between projects */
function ProjectsCarousel() {
  const [index, setIndex] = useState(0);
  const total = projects.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="mt-12" role="region" aria-roledescription="carousel" aria-label="Projects">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="grid w-full shrink-0 grid-cols-1 gap-10 lg:grid-cols-2"
              aria-hidden={i !== index}
              role="group"
              aria-label={`${i + 1} of ${total}`}
            >
              <ProjectImages title={project.title} images={project.images} />

              <div className="flex flex-col justify-center">
                <h3 className="text-2xl font-medium">{project.title}</h3>

                <p className="mt-5 max-w-xl leading-7 text-zinc-600">
                  {project.description}
                </p>

                <p className="mt-5 text-sm text-zinc-400">{project.tags}</p>

                {project.links && project.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-5">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline underline-offset-4 transition-colors hover:text-zinc-500"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {projects.map((project, i) => (
            <button
              key={project.title}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${project.title}`}
              aria-current={i === index}
              className={`h-1.5 transition-all duration-300 ${
                i === index ? "w-8 bg-zinc-900" : "w-4 bg-zinc-300 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm tabular-nums text-zinc-400">
            {index + 1} / {total}
          </span>

          <button
            onClick={prev}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center border border-zinc-200 text-lg transition-colors hover:border-zinc-900"
          >
            ←
          </button>

          <button
            onClick={next}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center border border-zinc-200 text-lg transition-colors hover:border-zinc-900"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Personal() {
  return (
    <main className="min-h-screen scroll-smooth bg-white text-zinc-900">
      {/* Left Sidebar */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-zinc-200 bg-white px-5 py-10">
        <div>
          <a href="#about" className="text-xl font-medium tracking-tight">
            Navya Seth
          </a>

          <p className="mt-2 text-sm leading-5 text-zinc-500">
            Robotics Engineering
          </p>

          <nav className="mt-12 flex flex-col gap-4 text-sm">
            {[
              ["About", "#about"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],

            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-zinc-500 transition-colors duration-300 hover:text-zinc-950"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 text-sm">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 transition-colors duration-300 hover:text-zinc-950"
        >
          Resume ↗
        </a>

        <a
          href="https://www.linkedin.com/in/navya-seth/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 transition-colors duration-300 hover:text-zinc-950"
        >
          LinkedIn ↗
        </a>

        <a
          href="mailto:navya.seth.20@gmail.com"
          className="text-zinc-500 transition-colors duration-300 hover:text-zinc-950"
        >
          Email ↗
        </a>
      </div>  
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        {/* About */}
        <section id="about" className="flex min-h-screen items-center px-16 py-19">
          <div className="max-w-3xl">
            <p className="text-sm text-zinc-400">Hello! I'm</p>

            <h1 className="mt-4 text-6xl font-medium tracking-tight">Navya Seth</h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-zinc-600">
              I'm a robotics engineer interested in building
              autonomous systems at the intersection of hardware and software.
              Check out what I'm doing below!
            </p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="px-16 py-24">
          <h2 className="text-2xl font-medium">Experience</h2>

          <div className="mt-12 max-w-3xl divide-y divide-zinc-200 border-y border-zinc-200">
            {experiences.map((exp) => (
              <div
                key={exp.role + exp.org}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[180px_1fr] md:gap-10"
              >
                <p className="text-sm text-zinc-400">{exp.dates}</p>

                <div>
                  <h3 className="text-lg font-medium">{exp.role}</h3>
                  <p className="mt-1 text-zinc-500">{exp.org}</p>

                  <ul className="mt-4 space-y-2 leading-7 text-zinc-600">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="min-h-screen px-16 py-24">
          <h2 className="text-2xl font-medium">Projects</h2>
          <ProjectsCarousel />
        </section>
      </div>
    </main>
  );
}
