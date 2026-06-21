import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Search,
  Share2,
  Palette,
  Monitor,
  ArrowRight,
  Sparkles,
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const services = [
  { icon: Search, title: "SEO & Growth", desc: "Rank higher, convert more. Data-driven SEO that compounds month over month." },
  { icon: Share2, title: "Social Media", desc: "Scroll-stopping content and paid social that builds communities, not just followers." },
  { icon: Palette, title: "Branding & Identity", desc: "Distinctive brand systems — logos, voice, and visual languages that stick." },
  { icon: Monitor, title: "Web Design & Dev", desc: "Beautiful, fast, conversion-focused websites built on a modern stack." },
];

const campaigns = [
  {
    title: "Nova Coffee — Rebrand",
    tag: "Branding",
    desc: "A complete brand refresh that lifted retail foot traffic by 38% in three months.",
    img: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80",
  },
  {
    title: "Hyperion Sportswear",
    tag: "Social Campaign",
    desc: "Launch campaign across TikTok and IG generating 12M organic impressions.",
    img: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80",
  },
  {
    title: "Atlas Finance — Web",
    tag: "Web Design",
    desc: "Fintech site overhaul: doubled signups and cut bounce rate by 41%.",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
  },
];

function HomePage() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "", details: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service || !form.details) {
      toast.error("Please complete every field.");
      return;
    }
    toast.success("Thanks! We'll be in touch within 24 hours.");
    setForm({ name: "", email: "", service: "", details: "" });
  };

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nav = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "campaigns", label: "Campaigns" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-rose-500">
              <Sparkles className="h-5 w-5 text-black" />
            </div>
            <span className="text-lg font-black tracking-tight">LUMEN<span className="text-amber-300">&</span>CO</span>
          </button>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="text-sm font-medium text-white/70 transition hover:text-white">
                {n.label}
              </button>
            ))}
            <Link to="/admin" className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium transition hover:bg-white hover:text-black">
              Admin
            </Link>
          </nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-white/10 bg-[#0a0a0a] md:hidden">
            <div className="flex flex-col gap-1 px-6 py-4">
              {nav.map((n) => (
                <button key={n.id} onClick={() => scrollTo(n.id)} className="py-2 text-left text-base font-medium text-white/80">
                  {n.label}
                </button>
              ))}
              <Link to="/admin" className="py-2 text-left text-base font-medium text-amber-300">Admin Panel</Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-400/20 via-rose-500/20 to-transparent blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Now booking Q3 partnerships
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Bold ideas.<br />
            <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent">Unmissable brands.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 md:text-xl">
            We're a creative agency for ambitious brands. Strategy, design, and storytelling that turn attention into loyalty.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("contact")}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-300"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("campaigns")}
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              See our work
            </button>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
            {[
              ["120+", "Brands launched"],
              ["$48M", "Client revenue driven"],
              ["18", "Industry awards"],
              ["9 yrs", "Crafting campaigns"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-black md:text-4xl">{n}</div>
                <div className="mt-1 text-sm text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-white/10 bg-[#0f0f0f] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest text-amber-300">Services</div>
              <h2 className="mt-2 max-w-2xl text-4xl font-black tracking-tight md:text-5xl">What we do, end to end.</h2>
            </div>
            <p className="max-w-md text-white/60">A full-service team blending strategy, creative, and performance under one roof.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.05]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-500 text-black">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
                <ArrowRight className="mt-6 h-5 w-5 text-white/40 transition group-hover:translate-x-1 group-hover:text-amber-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns */}
      <section id="campaigns" className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest text-amber-300">Past Campaigns</div>
              <h2 className="mt-2 max-w-2xl text-4xl font-black tracking-tight md:text-5xl">Work we're proud of.</h2>
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c) => (
              <article
                key={c.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f0f] transition hover:-translate-y-1 hover:border-white/30"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">{c.tag}</div>
                  <h3 className="mt-2 text-xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{c.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-amber-300">Contact</div>
            <h2 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">Let's build<br />something loud.</h2>
            <p className="mt-4 max-w-md text-white/60">
              Tell us about your project. We typically reply within one business day with next steps and a project estimate.
            </p>
            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-white/70"><Mail className="h-4 w-4 text-amber-300" /> hello@lumenandco.studio</div>
              <div className="flex items-center gap-3 text-white/70"><Phone className="h-4 w-4 text-amber-300" /> +1 (415) 555 0142</div>
              <div className="flex items-center gap-3 text-white/70"><MapPin className="h-4 w-4 text-amber-300" /> Brooklyn, NY · Lisbon, PT</div>
            </div>
          </div>
          <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <div className="grid gap-5">
              <Field label="Name">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                  placeholder="Jane Cooper"
                />
              </Field>
              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                  placeholder="jane@brand.com"
                />
              </Field>
              <Field label="Service needed">
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                >
                  <option value="">Select a service…</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </Field>
              <Field label="Project details">
                <textarea
                  rows={5}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="w-full resize-none rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                  placeholder="Tell us about your brand, timeline, and goals…"
                />
              </Field>
              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-rose-500 px-6 py-3.5 text-sm font-bold text-black transition hover:opacity-90"
              >
                Send Inquiry
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/40">
        © {new Date().getFullYear()} Lumen & Co. Crafted with care.
      </footer>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60">{label}</span>
      {children}
    </label>
  );
}
