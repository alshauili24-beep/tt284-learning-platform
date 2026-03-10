"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const challenges = [
  {
    id: 1,
    title: "Fix the Heading Tag",
    description: "The heading is not closed correctly. Fix the HTML code.",
    starterCode: `<h1>Welcome to CodeLearn<h1>`,
    expectedAnswer: `<h1>Welcome to CodeLearn</h1>`,
    hint: "Check the closing tag of h1.",
  },
  {
    id: 2,
    title: "Fix the Paragraph Color",
    description: "The CSS property name is wrong. Fix it.",
    starterCode: `<style>
p {
  colour: blue;
}
</style>

<p>Hello student</p>`,
    expectedAnswer: `<style>
p {
  color: blue;
}
</style>

<p>Hello student</p>`,
    hint: "Check the spelling of the CSS property.",
  },
  {
    id: 3,
    title: "Fix the Missing Label",
    description: "This form field needs better accessibility.",
    starterCode: `<form>
  <input type="text" name="username" />
</form>`,
    expectedAnswer: `<form>
  <label for="username">Username:</label>
  <input id="username" type="text" name="username" />
</form>`,
    hint: "Add a label and connect it with the input.",
  },
];

export default function BugHuntPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userCode, setUserCode] = useState(challenges[0].starterCode);
  const [result, setResult] = useState("");

  const currentChallenge = challenges[currentIndex];

  const normalizeCode = (code: string) => code.replace(/\s+/g, " ").trim();

  const checkAnswer = () => {
    if (normalizeCode(userCode) === normalizeCode(currentChallenge.expectedAnswer)) {
      setResult("✅ Correct! Great job — you fixed the bug.");
    } else {
      setResult("❌ Not correct yet. Try again and check the hint.");
    }
  };

  const resetCode = () => {
    setUserCode(currentChallenge.starterCode);
    setResult("");
  };

  const nextChallenge = () => {
    const nextIndex = (currentIndex + 1) % challenges.length;
    setCurrentIndex(nextIndex);
    setUserCode(challenges[nextIndex].starterCode);
    setResult("");
  };

  const previousChallenge = () => {
    const prevIndex = (currentIndex - 1 + challenges.length) % challenges.length;
    setCurrentIndex(prevIndex);
    setUserCode(challenges[prevIndex].starterCode);
    setResult("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-14">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-rose-300">
            Bug Hunt
          </p>
          <h1 className="mt-2 text-4xl font-bold">Interactive Bug Fix Challenges</h1>
          <p className="mt-4 text-lg text-slate-300">
            Find the mistake, fix the code, and improve your debugging skills step by step.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-rose-200">
                {currentChallenge.title}
              </h2>
              <p className="mt-2 text-slate-300">{currentChallenge.description}</p>
            </div>

            <div className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-300">
              Challenge {currentIndex + 1} of {challenges.length}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Your Code</h3>
                <button
                  onClick={resetCode}
                  className="rounded-xl bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-600"
                >
                  Reset
                </button>
              </div>

              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="h-80 w-full rounded-2xl border border-white/10 bg-slate-900 p-4 font-mono text-sm text-slate-200 outline-none"
                spellCheck={false}
              />
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold">Live Preview</h3>
              <iframe
                srcDoc={userCode}
                title="Bug Preview"
                className="h-80 w-full rounded-2xl bg-white"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={checkAnswer}
              className="rounded-2xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
            >
              Check Answer
            </button>

            <button
              onClick={previousChallenge}
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Previous
            </button>

            <button
              onClick={nextChallenge}
              className="rounded-2xl border border-sky-400/30 bg-sky-400/10 px-6 py-3 font-semibold text-sky-200 hover:bg-sky-400/20"
            >
              Next Challenge
            </button>

            <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
              Hint: {currentChallenge.hint}
            </div>
          </div>

          {result && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900 p-4 text-lg">
              {result}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}