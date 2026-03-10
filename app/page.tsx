
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
export default function TT284LearningPlatform() {
  const learningTracks = [
    {
      id: "web-basics",
      title: "Web Basics",
      level: "Beginner",
      description:
        "Understand the internet, the web, client-server model, request/response, static vs dynamic websites, and web standards.",
      lessons: [
        "Internet vs Web",
        "Client and Server",
        "Request and Response",
        "Static vs Dynamic Websites",
        "W3C and Web Standards"
      ]
    },
    {
      id: "html-core",
      title: "HTML Core",
      level: "Beginner",
      description:
        "Build page structure using headings, paragraphs, links, images, lists, tables, and semantic page sections.",
      lessons: [
        "HTML document structure",
        "Headings and paragraphs",
        "Links and images",
        "Lists and tables",
        "Divs and grouping"
      ]
    },
    {
      id: "forms-lab",
      title: "Forms Lab",
      level: "Intermediate",
      description:
        "Practice text fields, labels, password inputs, checkboxes, radio buttons, text areas, selects, and submit actions.",
      lessons: [
        "Text and password inputs",
        "Labels and accessibility",
        "Radio buttons and checkboxes",
        "Text area and file fields",
        "Submit, reset, and hidden inputs"
      ]
    },
    {
      id: "css-styling",
      title: "CSS Styling",
      level: "Intermediate",
      description:
        "Style pages with selectors, colors, typography, alignment, backgrounds, spacing, borders, padding, and external CSS files.",
      lessons: [
        "CSS syntax",
        "Colors and fonts",
        "Text alignment",
        "Box model",
        "Internal vs external CSS"
      ]
    },
    {
      id: "usability-accessibility",
      title: "Usability & Accessibility",
      level: "Intermediate",
      description:
        "Learn how to design easy-to-use and accessible websites through structure, labels, alt text, and clearer interaction.",
      lessons: [
        "Usability basics",
        "Site structure",
        "Clear navigation",
        "Accessible images",
        "Accessible forms"
      ]
    },
    {
      id: "bug-hunt",
      title: "Bug Hunt Mode",
      level: "All Levels",
      description:
        "Learn by fixing mistakes. Diagnose broken HTML and CSS examples and improve problem-solving like a real developer.",
      lessons: [
        "Tag closing errors",
        "Wrong nesting",
        "Broken stylesheet links",
        "Wrong CSS properties",
        "Form labeling mistakes"
      ]
    }
  ];

  const featuredLessons = [
    {
      title: "Lesson Example: Build a Basic Page",
      objective: "Create a simple HTML page with a heading, paragraph, and link.",
      steps: [
        "Write the HTML document structure.",
        "Add a title inside the head section.",
        "Insert an h1 heading and a paragraph.",
        "Add a hyperlink to another page or website."
      ],
      code: `<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Welcome to My Website</h1>\n    <p>This is a simple web page built with HTML.</p>\n    <a href="https://example.com">Visit Example</a>\n  </body>\n</html>`
    },
    {
      title: "Lesson Example: Style with CSS",
      objective: "Use CSS to improve readability and visual design.",
      steps: [
        "Target the page body.",
        "Set font family and background color.",
        "Style the heading color.",
        "Add spacing with padding."
      ],
      code: `body {\n  font-family: Arial, sans-serif;\n  background-color: #f8fafc;\n  padding: 24px;\n}\n\nh1 {\n  color: #0f172a;\n}\n\np {\n  color: #334155;\n}`
    },
    {
      title: "Lesson Example: Accessible Form",
      objective: "Create a simple form with labels and inputs.",
      steps: [
        "Add a form element.",
        "Create labels for each field.",
        "Add text and email inputs.",
        "Add a submit button."
      ],
      code: `<form>\n  <label for="name">Name:</label>\n  <input id="name" type="text" name="name" />\n\n  <label for="email">Email:</label>\n  <input id="email" type="email" name="email" />\n\n  <button type="submit">Send</button>\n</form>`
    }
  ];

  const challenges = [
    {
      title: "Challenge 1: Fix the Heading",
      broken: `<h1>Welcome to CodeLearn<h1>`,
      answer: "The closing tag should be </h1> instead of <h1>."
    },
    {
      title: "Challenge 2: Fix the CSS Property",
      broken: `p {\n  colour: blue;\n}`,
      answer: "Use color instead of colour for CSS in this tutorial context."
    },
    {
      title: "Challenge 3: Fix the Form Accessibility",
      broken: `<input type="text" name="student_name" />`,
      answer: "Add a label so the field is clearer and more accessible."
    }
  ];

  const stats = [
    { label: "Learning Tracks", value: "6" },
    { label: "Practice Lessons", value: "30+" },
    { label: "Bug Challenges", value: "50+" },
    { label: "Skill Focus", value: "HTML + CSS + UX" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-emerald-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.15),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="inline-flex rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-1 text-sm text-sky-200">
            TT284 Inspired Interactive Platform
          </div>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                CodeLearn TT284
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                A unique educational website that transforms web technology lessons into interactive labs,
                guided coding examples, and learn-from-errors challenges.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-sky-500 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.02]">
                  Start Learning
                </button>
                <button className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                  Open Bug Hunt
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <p className="text-3xl font-bold text-sky-300">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-14">
        <section>
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Platform Vision</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Learn web development by building and fixing</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              This platform is designed for learners who want more than theory. Every topic becomes a practical
              lesson with explanation, example, mini-task, and error-solving practice.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Learning Tracks</p>
              <h2 className="mt-2 text-3xl font-bold">Structured path for real understanding</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {learningTracks.map((track) => (
              <div key={track.id} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{track.title}</h3>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {track.level}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{track.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-200">
                  {track.lessons.map((lesson) => (
                    <li key={lesson} className="rounded-xl bg-slate-900/80 px-3 py-2">
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Step-by-Step Practice</p>
            <h2 className="mt-2 text-3xl font-bold">Guided lessons with real code</h2>
            <p className="mt-4 text-slate-300">
              Every concept is broken into small steps so learners build confidence without feeling overwhelmed.
            </p>

            <div className="mt-6 space-y-5">
              {featuredLessons.map((lesson) => (
                <div key={lesson.title} className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <h3 className="text-lg font-semibold text-emerald-200">{lesson.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{lesson.objective}</p>
                  <div className="mt-4">
                    <p className="mb-2 text-sm font-semibold text-white">Steps</p>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {lesson.steps.map((step) => (
                        <li key={step} className="rounded-xl bg-white/5 px-3 py-2">
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4">
                    <p className="mb-2 text-sm font-semibold text-white">Code Example</p>
                    <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-sm text-slate-200">
                      {lesson.code}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-rose-400/20 bg-rose-400/5 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-rose-300">Learn From Mistakes</p>
            <h2 className="mt-2 text-3xl font-bold">Bug Hunt Mode</h2>
            <p className="mt-4 text-slate-300">
              A special mode where learners inspect broken code, identify mistakes, and understand why the fix matters.
            </p>
            <div className="mt-6 space-y-4">
              {challenges.map((challenge) => (
                <div key={challenge.title} className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <h3 className="font-semibold text-rose-200">{challenge.title}</h3>
                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-sm text-slate-200">
                    {challenge.broken}
                  </pre>
                  <div className="mt-3 rounded-2xl border border-rose-300/20 bg-white/5 p-3 text-sm text-slate-300">
                    <span className="font-semibold text-white">Expected fix:</span> {challenge.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Interactive Code Learning",
              text: "Learners read, build, test, and improve code in one clear flow instead of jumping between files and notes."
            },
            {
              title: "Accessibility-Oriented",
              text: "The platform itself demonstrates good practice through labels, readable spacing, strong contrast, and better structure."
            },
            {
              title: "Built for Growth",
              text: "The same system can later include quizzes, progress saving, certificates, scoreboards, and teacher dashboards."
            }
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{item.text}</p>
            </div>
          ))}
        </section>
      </main>
       <Footer />
    </div>
  );
}
