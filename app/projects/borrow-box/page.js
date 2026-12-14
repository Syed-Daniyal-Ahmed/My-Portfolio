import Link from "next/link";
import Navbar from "@/components/navbar";
import Gallery from "@/components/Gallery";

const borrowbox_images = [
  { src: "/projects/borrow-box/Home.png", alt: "Home" },
  { src: "/projects/borrow-box/LendItem.png", alt: "LendItem" },
  { src: "/projects/borrow-box/Marketplace.png", alt: "Marketplace" },
  { src: "/projects/borrow-box/Dashboard.png", alt: "Dashboard" },
  { src: "/projects/borrow-box/Confirmation.png", alt: "Confirmation page" },
  { src: "/projects/borrow-box/Delivery.png", alt: "Delivery page" },
];

const features = [
  {
    number: "01",
    title: "Peer-to-Peer Rentals",
    description:
      "Users can list items they own and make them available for others to rent instead of purchasing them.",
  },
  {
    number: "02",
    title: "Rental Requests",
    description:
      "Borrowers can explore available listings and initiate rental requests with the respective lenders.",
  },
  {
    number: "03",
    title: "Rental Lifecycle",
    description:
      "Track the rental process from item dispatch and delivery through confirmation and completion.",
  },
  {
    number: "04",
    title: "Delivery Confirmation",
    description:
      "The receiver confirms that the item has arrived before the payment process proceeds, adding an extra verification step.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "JavaScript",
  "MongoDB",
  "Mongoose",
  "Auth.js",
];

export default function BorrowBoxPage() {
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
            PROJECT / 04
          </p>

          <h1 className="text-5xl font-medium tracking-[-0.05em] md:text-8xl">
            Borrow Box<span className="text-[#91b84d]">.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#696c63] md:text-xl">
            A peer-to-peer rental platform that makes it easier for people to
            lend and borrow items without having to purchase them.
          </p>

          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              ["TYPE", "Full-stack application"],
              ["FRAMEWORK", "Next.js"],
              ["DATABASE", "MongoDB"],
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
              Not everything needs to be bought. Sometimes it just needs to
              be borrowed.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              Borrow Box is a peer-to-peer rental application where users can
              make their belongings available to others. Instead of treating
              the platform as a marketplace for buying and selling, it focuses
              entirely on temporary access to items.
            </p>
          </div>
        </section>

        {/* Rental workflow */}
        <section className="border-b border-[#dedfd6] py-20">
          <p className="mb-12 text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            RENTAL WORKFLOW
          </p>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "List",
                description:
                  "A lender lists an item and makes it available for rental.",
              },
              {
                number: "02",
                title: "Request",
                description:
                  "A borrower finds an item and initiates a rental request.",
              },
              {
                number: "03",
                title: "Deliver",
                description:
                  "The lender dispatches the item and marks it as delivered.",
              },
              {
                number: "04",
                title: "Confirm",
                description:
                  "The receiver confirms arrival before payment proceeds.",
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

        {/* Engineering challenge */}
        <section className="grid gap-10 border-b border-[#dedfd6] py-20 md:grid-cols-[1fr_2fr]">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#829b42]">
            ENGINEERING CHALLENGE
          </p>

          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              Making delivery confirmation part of the payment workflow.
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-[#696c63]">
              A key requirement was ensuring that payment does not proceed
              merely because the lender marks an item as delivered. The
              receiver must explicitly confirm receipt first. This introduces
              an additional verification step into the rental lifecycle.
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
        
                <Gallery images={borrowbox_images} />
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
            href="https://github.com/Syed-Daniyal-Ahmed/Borrow-box"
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