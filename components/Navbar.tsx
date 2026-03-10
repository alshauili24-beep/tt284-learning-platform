import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-white">
          CodeLearn TT284
        </Link>

        <div className="flex items-center gap-5 text-sm text-slate-300">
          <Link href="/" className="transition hover:text-sky-300">
            Home
          </Link>
          <Link href="/lessons" className="transition hover:text-sky-300">
            Lessons
          </Link>
          <Link href="/bug-hunt" className="transition hover:text-sky-300">
            Bug Hunt
          </Link>
          <Link href="/playground" className="transition hover:text-sky-300">
            Playground
          </Link>
        </div>
      </div>
    </nav>
  );
}