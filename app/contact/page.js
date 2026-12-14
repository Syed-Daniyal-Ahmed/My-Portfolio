import Navbar from "@/components/navbar";

export default function Contact() {
  return (
    <div>
    <Navbar/>
    <main className="min-h-screen bg-white text-gray-900 px-6 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-sm font-medium text-gray-500 mb-4">
            GET IN TOUCH
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Let's connect<span className="text-lime-500">.</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
            Have an opportunity, a project idea, or just want to talk
            about technology? Feel free to reach out.
          </p>
        </div>

        {/* Contact Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <a
            href="mailto:syed.daniyal2006@outlook.com"
            className="group border border-gray-200 rounded-2xl p-8 hover:border-lime-400 hover:bg-lime-50 transition-all"
          >
            <span className="text-sm text-gray-400">01 / EMAIL</span>
            <h2 className="text-2xl font-semibold mt-8 mb-3">
              Email me
            </h2>
            <p className="text-gray-500 text-sm break-all">
              syed.daniyal2006@outlook.com
            </p>
            <span className="block mt-8 text-gray-400 group-hover:text-lime-600 transition">
              ↗
            </span>
          </a>

          <a
            href="https://linkedin.com/in/syed-daniyal-ahmed-16154122b/"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-gray-200 rounded-2xl p-8 hover:border-lime-400 hover:bg-lime-50 transition-all"
          >
            <span className="text-sm text-gray-400">02 / LINKEDIN</span>
            <h2 className="text-2xl font-semibold mt-8 mb-3">
              LinkedIn
            </h2>
            <p className="text-gray-500 text-sm">
              Let's connect professionally.
            </p>
            <span className="block mt-8 text-gray-400 group-hover:text-lime-600 transition">
              ↗
            </span>
          </a>

          <a
            href="https://github.com/Syed-Daniyal-Ahmed"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-gray-200 rounded-2xl p-8 hover:border-lime-400 hover:bg-lime-50 transition-all"
          >
            <span className="text-sm text-gray-400">03 / GITHUB</span>
            <h2 className="text-2xl font-semibold mt-8 mb-3">
              GitHub
            </h2>
            <p className="text-gray-500 text-sm">
              Check out what I'm building.
            </p>
            <span className="block mt-8 text-gray-400 group-hover:text-lime-600 transition">
              ↗
            </span>
          </a>

        </div>

        {/* Footer note */}
        <div className="mt-24 pt-8 border-t border-gray-200">
          <p className="text-gray-400 text-sm">
            Currently open to opportunities and interesting collaborations.
          </p>
        </div>

      </div>
    </main>
    </div>
  );
}