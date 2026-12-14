import Link from "next/link";
import Navbar from "@/components/navbar";
import Gallery from "@/components/Gallery";

const coderefine_images = [
  { src: "/projects/coderefine/Initial.png", alt: "Initial" },
  { src: "/projects/coderefine/Predicted_1.png", alt: "Predicted_1" },
  { src: "/projects/coderefine/Predicted_2.png", alt: "Predicted_2" },
  { src: "/projects/coderefine/Share_Receive.png", alt: "Shared_Receive" },
];

const features = [
  {
    number: "01",
    title: "Code Analysis",
    description:
      "Paste or upload source code and get an AI-generated analysis of its structure and behaviour.",
  },
  {
    number: "02",
    title: "Error Identification",
    description:
      "Identify potential errors and problematic sections of code, along with explanations.",
  },
  {
    number: "03",
    title: "Suggested Improvements",
    description:
      "Get suggested fixes and improvements to make code easier to understand and maintain.",
  },
  {
    number: "04",
    title: "Code Documentation",
    description:
      "Generate summaries, documentation and time and space complexity analysis for submitted code.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "MongoDB",
  "Mongoose",
  "Gemini API",
];

export default function CodeRefinePage() {
  return (
    <main className="min-h-screen bg-[#f8f8f4] text-[#20221e]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-10">

        {/* Back navigation */}
        <Link
          href="/projects"
          className="text-sm text-[#777970] transition hover:text-[#20221e]"
        >
          ← All projects
        </Link>

        {/* Hero */}
        <section className="mt-16 border-b border-[#dedfd6] pb-16">
          <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            PROJECT / 02
          </p>

          <h1 className="text-5xl font-medium tracking-[-0.05em] md:text-8xl">
            CodeRefine<span className="text-[#91b84d]">.AI</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#696c63] md:text-xl">
            An AI-powered code analysis tool that helps developers understand,
            debug and improve their code.
          </p>

          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["TYPE", "AI Developer Tool"],
              ["FRAMEWORK", "Next.js"],
              ["AI INTEGRATION", "Gemini API"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs tracking-widest text-[#92948b]">
                  {label}
                </p>
                <p className="mt-3 text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            OVERVIEW
          </p>

          <div>
            <h2 className="text-2xl leading-relaxed tracking-tight md:text-3xl">
              Understanding code is just as important as writing it.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              CodeRefine.AI was built to make code analysis more accessible.
              Developers can submit their code and receive an AI-generated
              breakdown covering its functionality, potential errors,
              improvements and complexity.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-[#696c63]">
              The application also maintains code snapshots, allowing submitted
              code and its associated history to be stored in MongoDB.
            </p>
          </div>
        </section>

        {/* Workflow */}
        <section className="border-b border-[#dedfd6] py-20">
          <p className="mb-12 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            HOW IT WORKS
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Submit code",
                description:
                  "Paste code directly or upload a source file for analysis.",
              },
              {
                number: "02",
                title: "AI analysis",
                description:
                  "The Gemini API processes the submitted code and generates analysis.",
              },
              {
                number: "03",
                title: "Review results",
                description:
                  "Explore explanations, errors, fixes, complexity and documentation.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#e5e6de] bg-white p-8"
              >
                <span className="text-sm text-[#91b84d]">
                  {step.number}
                </span>

                <h3 className="mt-8 text-xl font-medium">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-[#777970]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-b border-[#dedfd6] py-20">
          <p className="mb-12 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            CORE FEATURES
          </p>

          <div className="grid gap-x-16 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="border-t border-[#dedfd6] py-9"
              >
                <span className="text-sm text-[#91b84d]">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-medium tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-4 max-w-md leading-7 text-[#777970]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            ENGINEERING
          </p>

          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              Connecting AI analysis with persistent application data.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              CodeRefine.AI combines a Next.js application with the Gemini API
              for code analysis and MongoDB for storing code snapshots.
              This brings AI-generated feedback and persistent code history
              together in one application.
            </p>
          </div>
        </section>

        {/* Technologies */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            TECHNOLOGIES
          </p>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#dedfd6] px-5 py-2.5 text-sm text-[#55584f] transition hover:border-[#91b84d] hover:bg-[#f0f3e7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-20">
                <h2 className="text-3xl font-bold mb-8">
                  Project Gallery<span className="text-lime-500">.</span>
                </h2>
                <Gallery images={coderefine_images} />
        </section>

        {/* Footer */}
        <section className="flex flex-col justify-between gap-8 pt-16 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
              EXPLORE THE PROJECT
            </p>

            <h2 className="mt-4 text-3xl font-medium tracking-tight">
              Interested in the implementation?
            </h2>
          </div>

          <a
            href="https://github.com/Syed-Daniyal-Ahmed/CodeRefineAI"
            target="_blank"
            rel="noreferrer"
            className="w-fit border-b border-[#91b84d] pb-2 text-sm transition hover:text-[#829b42]"
          >
            View on GitHub ↗
          </a>
        </section>
      </div>

      <footer className="border-t border-[#e6e7df]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 text-sm text-[#777970] sm:flex-row md:px-10">
          <span>Syed Daniyal Ahmed © 2026</span>
          <Link href="/projects" className="hover:text-[#20221e]">
            Back to projects ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}