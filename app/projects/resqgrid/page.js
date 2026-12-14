import Navbar from "@/components/navbar";
import Gallery from "@/components/Gallery";

const resqgridImages = [
  { src: "/projects/resqgrid/home.png", alt: "Home" },
  { src: "/projects/resqgrid/SOS_Page.png", alt: "SOS" },
  { src: "/projects/resqgrid/map.png", alt: "Incident map" },
  { src: "/projects/resqgrid/responders.png", alt: "Responders" },
];

const features = [
  {
    number: "01",
    title: "SOS Management",
    description:
      "People can submit emergency requests without creating an account, reducing friction when help is needed.",
  },
  {
    number: "02",
    title: "Responder Coordination",
    description:
      "Registered responders can manage their availability and receive assignments for incoming emergencies.",
  },
  {
    number: "03",
    title: "Role-Based Access",
    description:
      "Separate access for responders and organisation heads, with permissions tailored to their responsibilities.",
  },
  {
    number: "04",
    title: "Incident Tracking",
    description:
      "Organisation heads can monitor incidents and manage their resolution status.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "MongoDB",
  "Mongoose",
  "Neo4j",
  "Auth.js",
  "bcryptjs",
];

export default function ResQGridPage() {
  return (
    <main className="min-h-screen bg-[#f8f8f4] text-[#20221e]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:px-10 md:pt-24">

        {/* Back navigation */}
        <a
          href="/projects"
          className="text-sm text-[#777970] transition hover:text-[#20221e]"
        >
          ← All projects
        </a>

        {/* Hero */}
        <section className="mt-16 border-b border-[#dedfd6] pb-16">
          <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            PROJECT / 01
          </p>

          <h1 className="text-5xl font-medium tracking-tight md:text-8xl">
            ResQGrid<span className="text-[#91b84d]">.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#696c63] md:text-xl">
            A disaster response coordination platform designed to connect
            emergency requests with available responders.
          </p>

          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["TYPE", "Full-stack application"],
              ["FRAMEWORK", "Next.js"],
              ["DATABASES", "MongoDB + Neo4j"],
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
              Coordinating disaster relief requires more than collecting
              emergency requests. It requires keeping requests, responders
              and assignments organised.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              ResQGrid provides a central platform where people can raise SOS
              requests and registered responders can coordinate assistance.
              Organisation heads can oversee incidents and track their
              resolution.
            </p>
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

        {/* Engineering challenge */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            ENGINEERING CHALLENGE
          </p>

          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              Maintaining consistency across two databases.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              ResQGrid uses MongoDB alongside Neo4j, making data consistency
              across both databases an important engineering consideration.
              Keeping related information aligned across separate data stores
              was one of the key challenges during development.
            </p>
          </div>
        </section>

        {/* Tech stack */}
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

        <Gallery images={resqgridImages} />
      </section>

        {/* Project links */}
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
            href="https://github.com/ranvijay444777-pixel/ResQGrid1"
            target="_blank"
            rel="noreferrer"
            className="w-fit border-b border-[#91b84d] pb-2 text-sm transition hover:text-[#829b42]"
          >
            View on GitHub ↗
          </a>
        </section>
      </div>
    </main>
  );
}
