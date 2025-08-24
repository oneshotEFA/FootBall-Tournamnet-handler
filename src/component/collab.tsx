"use client";

import {
  Users,
  Lightbulb,
  Rocket,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";

export default function Collaborate() {
  return (
    <div className="relative min-h-[80vh] w-full overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex items-center justify-center px-6 py-20">
      {/* Blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-pink-600/30 blur-3xl" />

      <div className="relative w-full max-w-4xl text-center">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
          Let’s Collaborate
        </h1>
        <p className="mt-4 text-gray-300/90 text-lg max-w-2xl mx-auto">
          Open to partnerships, side projects, or brainstorming big ideas. If
          you’ve got a vision, let’s build it together!
        </p>

        {/* 3 value props */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card
            icon={<Users className="h-6 w-6 text-indigo-400" />}
            title="Team Up"
            desc="Work together on exciting projects."
          />
          <Card
            icon={<Lightbulb className="h-6 w-6 text-fuchsia-400" />}
            title="Innovate"
            desc="Brainstorm creative solutions and ideas."
          />
          <Card
            icon={<Rocket className="h-6 w-6 text-pink-400" />}
            title="Launch"
            desc="Bring concepts to life and ship fast."
          />
        </div>

        {/* Call-to-action */}
        <div className="mt-10">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-6 py-3 font-semibold shadow-lg hover:opacity-95"
          >
            🚀 Get in Touch
          </a>
        </div>

        {/* Socials */}
        <div className="mt-8 flex justify-center gap-4 text-gray-400">
          <Social icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" />
          <Social icon={<Twitter className="h-4 w-4" />} label="Twitter" />
          <Social icon={<Github className="h-4 w-4" />} label="GitHub" />
        </div>
      </div>
    </div>
  );
}

function Card({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur hover:bg-white/10 transition">
      <div className="mb-3">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-gray-400 text-sm">{desc}</p>
    </div>
  );
}

function Social({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
      aria-label={label}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
