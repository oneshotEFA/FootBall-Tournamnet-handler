"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Rocket,
  Mail,
  Clock,
  Instagram,
  Twitter,
  Github,
} from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
  /** ISO string or Date; omit to hide countdown */
  launchAt?: string | Date;
};

export default function ComingSoon({
  title = "Coming Soon",
  subtitle = "We’re crafting something awesome. Stay tuned!",
  // By default: 30 days from now
  launchAt,
}: Props) {
  const target = useMemo(() => {
    if (!launchAt) return null;
    return typeof launchAt === "string" ? new Date(launchAt) : launchAt;
  }, [launchAt]);

  const [remaining, setRemaining] = useState<{
    d: number;
    h: number;
    m: number;
    s: number;
  } | null>(null);

  useEffect(() => {
    if (!target) return;
    const tick = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, target.getTime() - now);
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setRemaining({ d, h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="relative min-h-[80vh] w-full overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex items-center justify-center px-6 py-20">
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-fuchsia-600/30 blur-3xl" />
      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.2) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-3xl">
        {/* Badge */}
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 backdrop-blur">
          <Rocket className="h-4 w-4" />
          <span className="text-xs tracking-wide uppercase">
            Launching Soon
          </span>
        </div>

        {/* Big heading */}
        <h1 className="text-center text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent animate-[pulse_4s_ease-in-out_infinite]">
            {title}
          </span>
        </h1>

        <p className="mt-4 text-center text-gray-300/90 text-lg md:text-xl">
          {subtitle}
        </p>

        {/* Countdown */}
        {target && remaining && (
          <div className="mt-8">
            <div className="mx-auto w-fit rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="flex items-center justify-center gap-6">
                <TimeBox label="Days" value={remaining.d} />
                <Divider />
                <TimeBox label="Hours" value={remaining.h} />
                <Divider />
                <TimeBox label="Minutes" value={remaining.m} />
                <Divider />
                <TimeBox label="Seconds" value={remaining.s} />
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Clock className="h-3.5 w-3.5" />
                <span>Counting down to {target.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Notify form */}
        <form
          className="mx-auto mt-10 flex w-full max-w-xl gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            // handle submit here
          }}
        >
          <div className="flex-1 relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="email"
              required
              placeholder="Enter your email to get notified"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-10 py-3 placeholder:text-gray-400 outline-none focus:border-indigo-400/60"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-3 font-semibold shadow-lg shadow-indigo-900/30 hover:opacity-95 active:opacity-90"
          >
            <Bell className="h-4 w-4" />
            Notify Me
          </button>
        </form>

        {/* Social row */}
        <div className="mt-8 flex justify-center gap-4 text-gray-400">
          <Social icon={<Twitter className="h-4 w-4" />} label="Twitter" />
          <Social icon={<Instagram className="h-4 w-4" />} label="Instagram" />
          <Social icon={<Github className="h-4 w-4" />} label="GitHub" />
        </div>

        {/* Footer line */}
        <div className="mt-10 flex justify-center">
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}

function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <div className="min-w-[72px] rounded-xl bg-black/30 px-4 py-3 text-3xl font-black tracking-widest">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-wider text-gray-400">
        {label}
      </div>
    </div>
  );
}

function Divider() {
  return <span className="text-gray-600">:</span>;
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
