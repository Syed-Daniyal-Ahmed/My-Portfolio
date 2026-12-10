import Link from "next/link";
import Navbar from "@/components/navbar";

const projects = [
  {
    number: "01",
    name: "ResQGrid",
    category: "FULL-STACK · DISASTER RESPONSE",
    description:
      "A disaster response coordination platform connecting emergency requests with available responders.",
    stack: ["Next.js", "MongoDB", "Neo4j", "Auth.js"],
    href: "/projects/resqgrid",
    featured: true,
  },
  {
    number: "02",
    name: "Borrow Box",
    category: "FULL-STACK · WEB APPLICATION",
    description:
      "A peer-to-peer rental platform that allows users to lend and borrow items.",
    stack: ["Next.js", "MongoDB", "Mongoose", "Auth.js"],
    href: "/projects/borrow-box",
  },
  {
    number: "03",
    name: "CodeRefine.AI",
    category: "AI · DEVELOPER TOOL",
    description:
      "An AI-powered code analysis tool that explains code, identifies issues and suggests improvements.",
    stack: ["Next.js", "MongoDB", "Gemini API"],
    href: "/projects/coderefine",
  },
  {
    number: "04",
    name: "Sea Level Rise Simulator",
    category: "SIMULATION · GEOSPATIAL",
    description:
      "An interactive simulation visualising the effects of rising sea levels on geographical areas.",
    stack: ["Next.js", "React", "Leaflet", "Google Elevation API"],
    href: "/projects/sea-level-rise",
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f8f8f4] text-[#20221e]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-10">
        {/* Page heading */}
        <section className="border-b border-[#dedfd6] pb-16">
          <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            THE WORK
          </p>

          <h1 className="text-5xl font-medium tracking-[-0.05em] md:text-8xl">
            Projects<span className="text-[#91b84d]">.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-xl text-lg leading-8 text-[#777970]">
              A collection of things I've built, problems I've explored and
              ideas I've turned into working applications.
            </p>

            <p className="text-xs tracking-widest text-[#92948b]">
              {projects.length} PROJECTS
            </p>
          </div>
        </section>

        {/* Featured project */}
        <section className="py-14">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            FEATURED PROJECT
          </p>

          <Link
            href="/projects/resqgrid"
            className="group block overflow-hidden rounded-2xl border border-[#e5e6de] bg-[#eff1e8] transition hover:border-[#b9ca91]"
          >
            <div className="grid md:grid-cols-[1.1fr_1fr]">
              <div className="flex min-h-[320px] flex-col justify-between p-8 md:p-12">
                <span className="text-xs tracking-widest text-[#829b42]">
                  01 / FULL-STACK APPLICATION
                </span>

                <div>
                  <h2 className="text-4xl font-medium tracking-tight md:text-6xl">
                    ResQGrid<span className="text-[#91b84d]">.</span>
                  </h2>

                  <p className="mt-5 max-w-md leading-7 text-[#777970]">
                    Coordinating emergency requests and responders through a
                    disaster response platform.
                  </p>

                  <p className="mt-8 text-sm font-medium">
                    Explore project{" "}
                    <span className="inline-block transition group-hover:translate-x-1">
                      ↗
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </section>

        {/* Other projects */}
        <section className="pt-10">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-medium tracking-tight">
              More projects
            </h2>
            <span className="text-xs tracking-widest text-[#92948b]">
              02 — 04
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(1).map((project) => (
              <Link
                key={project.number}
                href={project.href}
                className="group flex min-h-[310px] flex-col justify-between rounded-2xl border border-[#e5e6de] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#b9ca91] hover:shadow-lg hover:shadow-[#20221e]/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#91b84d]">
                    {project.number} / PROJECT
                  </span>
                  <span className="text-xl text-[#92948b] transition group-hover:translate-x-1 group-hover:text-[#829b42]">
                    ↗
                  </span>
                </div>

                <div className="mt-12">
                  <p className="text-[10px] font-medium tracking-[0.15em] text-[#92948b]">
                    {project.category}
                  </p>

                  <h3 className="mt-4 text-3xl font-medium tracking-tight">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[#777970]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#f1f2eb] px-3 py-1.5 text-xs text-[#696c63]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-[#e6e7df]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 text-sm text-[#777970] sm:flex-row md:px-10">
          <span>Syed Daniyal Ahmed © 2026</span>
          <Link href="/" className="hover:text-[#20221e]">
            Back to home ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}