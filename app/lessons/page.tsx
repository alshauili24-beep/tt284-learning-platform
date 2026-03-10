import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { lessons } from "@/data/lessons";

export default function LessonsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-14">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-300">
            Lessons
          </p>
          <h1 className="mt-2 text-4xl font-bold">Learning Modules</h1>
          <p className="mt-4 text-lg text-slate-300">
            Explore structured lessons based on TT284 topics in web development.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{lesson.title}</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                  {lesson.level}
                </span>
              </div>
              <p className="mt-4 leading-7 text-slate-300">
                {lesson.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}