"use client";

import { useState } from "react";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Github,
  Twitter,
  Instagram,
} from "lucide-react";
import Link from "next/link";

export default function ContactMe() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Message sent! 🚀 (you can connect this to an API/email service)");
    }, 1500);
  };

  return (
    <div className="relative min-h-[80vh] w-full overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex items-center justify-center px-6 py-20">
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-fuchsia-600/30 blur-3xl" />

      <div className="relative w-full max-w-3xl">
        <h1 className="text-center text-5xl font-extrabold bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="mt-4 text-center text-gray-300/90 text-lg">
          Got a question or want to say hi? Drop me a message.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 w-full max-w-xl mx-auto"
        >
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-10 py-3 placeholder:text-gray-400 focus:border-indigo-400/60 outline-none"
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              required
              type="email"
              placeholder="Your Email"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-10 py-3 placeholder:text-gray-400 focus:border-indigo-400/60 outline-none"
            />
          </div>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <textarea
              required
              rows={4}
              placeholder="Your Message"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-10 py-3 pl-10 placeholder:text-gray-400 focus:border-indigo-400/60 outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-3 font-semibold shadow-lg shadow-indigo-900/30 hover:opacity-95 active:opacity-90"
          >
            <Send className="h-4 w-4" />
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Social row */}
        <div className="mt-8 flex justify-center gap-4 text-gray-400">
          <Link href={"#"}>
            <Social icon={<Twitter className="h-4 w-4" />} label="Twitter" />
          </Link>
          <Link
            href={
              "https://www.instagram.com/eph_mesfin?igsh=dTFwemZ0MjY4czNw&utm_source=qr"
            }
          >
            <Social
              icon={<Instagram className="h-4 w-4" />}
              label="Instagram"
            />
          </Link>
          <Link href={"https://github.com/oneshotEFA"}>
            <Social icon={<Github className="h-4 w-4" />} label="GitHub" />
          </Link>
        </div>
      </div>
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
