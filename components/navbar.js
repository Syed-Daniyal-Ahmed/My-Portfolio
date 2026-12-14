import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-[#e6e7df]">
      <nav className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 sm:flex-row md:px-10">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-[#20221e]"
        >
          Syed Daniyal Ahmed<span className="text-[#91b84d]">.</span>
        </Link>

        <div className="flex items-center gap-7 text-sm text-[#777970]">
          <Link href="/" className="transition hover:text-[#20221e]">
            Home
          </Link>
          <Link href="/projects" className="transition hover:text-[#20221e]">
            Projects
          </Link>
          <Link href="/contact" className="transition hover:text-[#20221e]">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}