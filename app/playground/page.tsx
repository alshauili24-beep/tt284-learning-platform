"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const defaultCode = `<!DOCTYPE html>
<html>
<head>
  <title>My Practice Page</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      background-color: #f8fafc;
    }

    h1 {
      color: #0f172a;
    }

    p {
      color: #334155;
    }

    .card {
      background: white;
      padding: 16px;
      border-radius: 12px;
      border: 1px solid #cbd5e1;
      max-width: 400px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello TT284</h1>
    <p>This is a live HTML and CSS practice area.</p>
  </div>
</body>
</html>`;

export default function PlaygroundPage() {
  const [code, setCode] = useState(defaultCode);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-14">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
            Playground
          </p>
          <h1 className="mt-2 text-4xl font-bold">Live Code Editor</h1>
          <p className="mt-4 text-lg text-slate-300">
            Write HTML and CSS, then see the result instantly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Code Editor</h2>
              <button
                onClick={() => setCode(defaultCode)}
                className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600"
              >
                Reset Code
              </button>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-[500px] w-full rounded-2xl border border-white/10 bg-slate-900 p-4 font-mono text-sm text-slate-200 outline-none"
              spellCheck={false}
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <h2 className="mb-4 text-xl font-semibold">Live Preview</h2>
            <iframe
              srcDoc={code}
              title="Live Preview"
              sandbox="allow-scripts"
              className="h-[500px] w-full rounded-2xl bg-white"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}