import Link from "next/link";
import Navbar from "@/components/navbar";
import Gallery from "@/components/Gallery";

const sealevel_images = [
  { src: "/projects/sea-level-rise/LockPort.png", alt: "LockPort" },
  { src: "/projects/sea-level-rise/Retrieved.png", alt: "Retrieved" },
  { src: "/projects/sea-level-rise/Configs.png", alt: "Configs" },
];

const features = [
  {
    number: "01",
    title: "Interactive Map",
    description:
      "Explore geographical areas through an interactive map powered by Leaflet and OpenStreetMap.",
  },
  {
    number: "02",
    title: "Elevation Analysis",
    description:
      "Retrieve geographical elevation data using the Google Elevation API to understand the terrain.",
  },
  {
    number: "03",
    title: "Grid-Based Simulation",
    description:
      "Divide selected geographical regions into smaller grid cells to perform localised flood analysis.",
  },
  {
    number: "04",
    title: "Flood Threshold",
    description:
      "Apply a configurable water-level threshold to identify grid cells that fall below the simulated water level.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "Leaflet",
  "React Leaflet",
  "OpenStreetMap",
  "Google Elevation API",
];

export default function SeaLevelRisePage() {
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
            PROJECT / 03
          </p>

          <h1 className="max-w-5xl text-5xl font-medium leading-[1.08] tracking-[-0.05em] md:text-8xl">
            Sea Level Rise
            <br />
            <span className="text-[#91b84d]">Simulator.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#696c63] md:text-xl">
            An interactive geographical simulation exploring how rising sea
            levels can affect real-world terrain.
          </p>

          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["TYPE", "Geospatial Simulation"],
              ["FRAMEWORK", "Next.js"],
              ["MAP ENGINE", "Leaflet"],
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
              What happens when the water rises and the terrain doesn't?
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              The Sea Level Rise Simulator is a geographical simulation
              project that explores the potential impact of increasing water
              levels due to global warming on selected regions. It combines interactive mapping
              with elevation data to model which parts of a geographical
              area could be affected.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-[#696c63]">
              Rather than relying on a static visualisation, the application
              uses geographical data and a grid-based approach to represent
              terrain at a more granular level.
            </p>
          </div>
        </section>

        {/* Simulation workflow */}
        <section className="border-b border-[#dedfd6] py-20">
          <p className="mb-12 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            SIMULATION WORKFLOW
          </p>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Select region",
                description:
                  "Choose a geographical area to explore through the interactive map.",
              },
              {
                number: "02",
                title: "Generate grid",
                description:
                  "Divide the selected region into smaller cells for elevation analysis.",
              },
              {
                number: "03",
                title: "Retrieve elevation",
                description:
                  "Fetch elevation values for grid locations using the Google Elevation API.",
              },
              {
                number: "04",
                title: "Simulate flooding",
                description:
                  "Compare elevation values against the selected water-level threshold.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#e5e6de] bg-white p-7"
              >
                <span className="text-sm text-[#91b84d]">
                  {step.number}
                </span>

                <h3 className="mt-8 text-xl font-medium">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#777970]">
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

        {/* Technical challenge */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            ENGINEERING CHALLENGE
          </p>

          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              Turning geographical data into a usable simulation.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              One of the main engineering considerations is retrieving
              elevation data for a grid of geographical coordinates while
              managing API request limits. The application uses batched
              elevation requests to process grid data efficiently instead
              of making an individual request for every location.
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-[#696c63]">
              The simulation also needs to translate elevation values into
              a visual representation that makes affected areas easy to
              identify on the map.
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
                
          <Gallery images={sealevel_images} />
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
            href="https://github.com/Syed-Daniyal-Ahmed/Sea-Level-Rise-Simulator"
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