import { Home, Info, Sparkles } from 'lucide-react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 text-slate-100">
      <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-4 py-1.5 text-sm font-medium text-indigo-300 ring-1 ring-indigo-400/30">
        <Sparkles className="size-4" aria-hidden="true" />
        React + Vite + Tailwind + Router + Axios + Lucide
      </span>
      <h1 className="text-4xl font-bold tracking-tight">Project Initialization</h1>
      <p className="max-w-md text-center text-slate-400">
        Frontend and Laravel backend live in separate directories with isolated environment
        configuration.
      </p>
      <nav className="flex gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          <Home className="size-4" aria-hidden="true" />
          Home
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5"
        >
          <Info className="size-4" aria-hidden="true" />
          About
        </Link>
      </nav>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-slate-100">
      <h1 className="text-3xl font-bold">About</h1>
      <p className="text-slate-400">Base project structure for TEST-1.</p>
      <Link to="/" className="text-sm font-semibold text-indigo-300 hover:text-indigo-200">
        Back home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}
