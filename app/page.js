import Link from "next/link";
import Navbar from "@/components/navbar";

const projects = [
  {
    number: "01",
    name: "ResQGrid",
    category: "Disaster Response Platform",
    description:
      "A disaster response coordination platform connecting emergency requests with available responders.",
    stack: "Next.js · MongoDB · Neo4j",
    href: "/projects/resqgrid",
  },
  {
    number: "02",
    name: "Borrow Box",
    category: "Peer-to-Peer Rental",
    description:
      "A peer-to-peer rental platform that lets users lend and rent items with a delivery confirmation workflow.",
    stack: "Next.js · React · MongoDB · Auth.js",
    href: "/projects/borrow-box",
  },
  {
    number: "03",
    name: "Sea Level Rise Simulator",
    category: "Simulation · Mapping",
    description:
      "An interactive geographical simulation exploring the impact of rising sea levels.",
    stack: "Next.js · React · Leaflet",
    href: "/projects/sea-level-rise",
  },
  {
    number: "04",
    name: "CodeRefine.AI",
    category: "AI-powered Developer Tool",
    description:
      "An application that analyses code, identifies issues and generates explanations and improvements.",
    stack: "Next.js · MongoDB · Gemini API",
    href: "/projects/coderefine",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8f4] text-[#20221e]">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto flex min-h-[650px] max-w-7xl flex-col justify-center px-6 py-24 md:px-10">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#91b84d]" />
          <p className="text-xs font-medium tracking-[0.2em] text-[#777970]">
            COMPUTER SCIENCE STUDENT
          </p>
        </div>

        <h1 className="max-w-5xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-8xl">
          I build software.
          <br />
          I explore how it{" "}
          <span className="text-[#91b84d]">works.</span>
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <p className="max-w-xl text-base leading-8 text-[#777970] md:text-lg">
            I'm a computer science student interested in software engineering,
            full stack and backend systems and building practical applications. I enjoy
            understanding what's happening beneath the surface, not just
            getting things to work.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-[#20221e] px-7 py-3.5 text-sm text-white transition hover:bg-[#41443b]"
            >
              Explore my work ↗
            </Link>

            <a
              href="https://github.com/Syed-Daniyal-Ahmed"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#d8d9d0] px-7 py-3.5 text-sm transition hover:border-[#91b84d]"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="mt-28 flex flex-col justify-between gap-4 border-t border-[#dedfd6] pt-5 text-xs tracking-[0.15em] text-[#92948b] sm:flex-row">
          <span>BUILDING · LEARNING · EXPERIMENTING</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-y border-[#e6e7df] bg-[#f1f2eb]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1fr_2fr] md:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            A LITTLE ABOUT ME
          </p>

          <div>
            <h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-tight md:text-4xl">
              Curious about systems, interested in engineering, and always
              building something.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#777970]">
              My interests lie in backend development, software systems and
              understanding how different technologies work together. Most
              of my learning happens by building projects, experimenting and
              solving problems along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Selected projects */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
              SELECTED WORK
            </p>
            <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
              Things I've built<span className="text-[#91b84d]">.</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="w-fit border-b border-[#91b84d] pb-1 text-sm hover:text-[#829b42]"
          >
            View all projects ↗
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link
              key={project.number}
              href={project.href}
              className={`group flex min-h-[300px] flex-col justify-between rounded-2xl border border-[#e5e6de] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#b9ca91] hover:shadow-lg hover:shadow-[#20221e]/5`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#91b84d]">
                    {project.number} / PROJECT
                  </span>
                  <span className="text-xl text-[#92948b] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#829b42]">
                    ↗
                  </span>
                </div>

                <p className="mt-12 text-xs tracking-wider text-[#92948b]">
                  {project.category.toUpperCase()}
                </p>

                <h3 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">
                  {project.name}
                </h3>

                <p className="mt-4 max-w-xl leading-7 text-[#777970]">
                  {project.description}
                </p>
              </div>

              <p className="mt-10 text-xs tracking-wide text-[#777970]">
                {project.stack}
              </p>
            </Link>
          ))}
        </div>
      </section>


      {/* Education */}
<section className="border-t border-[#e6e7df] px-6 py-24 md:px-10">
  <div className="mx-auto max-w-7xl">
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#91b84d]">
      Background
    </p>
    <h2 className="mb-12 text-4xl font-semibold tracking-tight text-[#20221e]">
      Education
    </h2>

    <div className="space-y-10">
      {[
        {
          degree: "Bachelor of Technology in Computer Science and Engineering",
          institution: "Vellore Institute of Technology, Chennai",
          period: "2024 – 2028",
          score: "CGPA: 9.02",
        },
        {
          degree: "Class 12th · CBSE",
          institution: "Step by Step High School, Udaipur",
          period: "2023 – 2024",
          score: "93.4%",
        },
        {
          degree: "Class 10th · CBSE",
          institution: "Zinc Vidyalaya, Hurda",
          period: "2021 – 2022",
          score: "94.6%",
        },
      ].map((item) => (
        <div
          key={item.degree}
          className="grid gap-3 border-b border-[#e6e7df] pb-8 md:grid-cols-[1fr_auto]"
        >
          <div>
            <h3 className="text-lg font-medium text-[#20221e]">
              {item.degree}
            </h3>
            <p className="mt-2 text-sm text-[#777970]">
              {item.institution}
            </p>
            <p className="mt-2 text-sm font-medium text-[#829b42]">
              {item.score}
            </p>
          </div>
          <p className="text-sm text-[#777970]">{item.period}</p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Technical Skills */}
<section className="border-t border-[#e6e7df] px-6 py-24 md:px-10">
  <div className="mx-auto max-w-7xl">
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#91b84d]">
      What I work with
    </p>
    <h2 className="mb-12 text-4xl font-semibold tracking-tight text-[#20221e]">
      Technical Skills
    </h2>

    <div className="grid gap-10 md:grid-cols-2">
      {[
        ["Languages", "Python, C++, JavaScript, HTML5, CSS3"],
        ["Frameworks", "Next.js, React.js, Node.js, Auth.js"],
        ["Databases & ML", "MySQL, MongoDB, Mongoose, Supervised & Unsupervised ML"],
        ["Tools & Concepts", "Git, GitHub, Data Structures & Algorithms"],
        ["Soft Skills", "Critical Thinking, Event Organisation, Problem Solving, Adaptability, Collaboration"],
      ].map(([title, skills]) => (
        <div key={title} className="border-b border-[#e6e7df] pb-6">
          <h3 className="mb-3 text-sm font-medium text-[#829b42]">
            {title}
          </h3>
          <p className="text-base leading-7 text-[#55574f]">{skills}</p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Achievements */}
<section className="border-t border-[#e6e7df] px-6 py-24 md:px-10">
  <div className="mx-auto max-w-7xl">
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#91b84d]">
      Beyond academics
    </p>
    <h2 className="mb-12 text-4xl font-semibold tracking-tight text-[#20221e]">
      Achievements
    </h2>

    <div className="space-y-6">
      {[
        "Active member of the Fitness Club at VIT Chennai; coordinated and managed multiple fitness events, contributing to event planning, logistics, and participant engagement.",
        "Maintained strong academic performance throughout school and higher secondary education.",
        "Solved 150+ problems on LeetCode, demonstrating problem-solving and algorithmic skills.",
      ].map((achievement, i) => (
        <div key={i} className="flex gap-5 border-b border-[#e6e7df] pb-6">
          <span className="text-sm font-medium text-[#91b84d]">
            0{i + 1}
          </span>
          <p className="max-w-3xl text-base leading-7 text-[#55574f]">
            {achievement}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Certifications */}
<section className="border-t border-[#e6e7df] px-6 py-24 md:px-10">
  <div className="mx-auto max-w-7xl">
    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#91b84d]">
      Continuous learning
    </p>
    <h2 className="mb-12 text-4xl font-semibold tracking-tight text-[#20221e]">
      Certifications
    </h2>

    <div className="grid gap-6 md:grid-cols-2">
      {[
        {
          name: "Machine Learning Specialization",
          issuer: "DeepLearning.AI & Stanford University",
          detail: "Supervised and unsupervised ML techniques with practical implementations.",
        },
        {
          name: "Networking Basics",
          issuer: "Cisco Networking Academy",
          detail: "Foundational concepts of computer networking and network protocols.",
        },
        {
          name: "Networking Addressing & Basic Troubleshooting",
          issuer: "Cisco Networking Academy",
          detail: "IP addressing, subnetting, and network diagnostics.",
        },
      ].map((cert) => (
        <div
          key={cert.name}
          className="rounded-xl border border-[#e6e7df] p-6"
        >
          <h3 className="text-lg font-medium text-[#20221e]">
            {cert.name}
          </h3>
          <p className="mt-2 text-sm text-[#829b42]">{cert.issuer}</p>
          <p className="mt-4 text-sm leading-6 text-[#777970]">
            {cert.detail}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-[#e6e7df]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 text-sm text-[#777970] sm:flex-row md:px-10">
          <span>Syed Daniyal Ahmed © 2026</span>
          <span>Designed and built with curiosity.</span>
        </div>
      </footer>
    </main>
  );
}