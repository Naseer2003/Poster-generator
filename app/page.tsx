import Link from 'next/link';
import {
  Layers,
  Type,
  Image as ImageIcon,
  Download,
  Palette,
  Zap,
  ArrowRight,
  Square,
  Circle,
  Triangle,
} from 'lucide-react';

const FEATURES = [
  {
    icon: <Type size={22} className="text-violet-400" />,
    title: 'Rich Text Editing',
    desc: 'Add styled text with custom fonts, sizes, colors, letter spacing, and alignment.',
  },
  {
    icon: <ImageIcon size={22} className="text-cyan-400" />,
    title: 'Image Upload',
    desc: 'Drag and drop images or browse files. Scale, rotate, and reposition freely.',
  },
  {
    icon: <Square size={22} className="text-emerald-400" />,
    title: 'Shape Library',
    desc: 'Insert rectangles, circles, and triangles with custom fills, strokes, and opacity.',
  },
  {
    icon: <Palette size={22} className="text-pink-400" />,
    title: 'Color Picker',
    desc: 'Full-spectrum HSV color picker with hex input and 28 curated preset swatches.',
  },
  {
    icon: <Layers size={22} className="text-amber-400" />,
    title: 'Layer Control',
    desc: 'Bring forward, send backward, bring to front, or send to back with one click.',
  },
  {
    icon: <Download size={22} className="text-blue-400" />,
    title: 'PNG / JPG Export',
    desc: 'Export your poster at up to 3× resolution in PNG or JPEG with quality control.',
  },
  {
    icon: <Zap size={22} className="text-orange-400" />,
    title: 'Undo / Redo',
    desc: 'Full history stack so you can explore ideas freely and step back anytime.',
  },
  {
    icon: <Circle size={22} className="text-teal-400" />,
    title: 'Canvas Presets',
    desc: 'Choose from HD, Story, Square, A4, and social media banner presets instantly.',
  },
];

const CANVAS_SIZES = [
  { label: 'Instagram Post', size: '1080 × 1080' },
  { label: 'Story / Reel', size: '1080 × 1920' },
  { label: 'Twitter Banner', size: '1200 × 628' },
  { label: 'A4 Poster', size: '595 × 842' },
  { label: 'Full HD', size: '1920 × 1080' },
];

const SHAPES = [
  { icon: <Square size={20} />, color: 'violet', style: { left: '10%', top: '20%' } },
  { icon: <Circle size={16} />, color: 'cyan', style: { left: '78%', top: '15%' } },
  { icon: <Triangle size={18} />, color: 'pink', style: { left: '85%', top: '60%' } },
  { icon: <Square size={12} />, color: 'emerald', style: { left: '5%', top: '70%' } },
  { icon: <Circle size={24} />, color: 'amber', style: { left: '55%', top: '10%' } },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white overflow-x-hidden">

      {/* ── Navigation ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/[0.05] glass">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-900/40">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">PosterGen</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/editor"
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 transition-all shadow-lg shadow-violet-900/30"
          >
            Open Editor
          </Link>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 px-6 overflow-hidden">

        {/* Background glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute top-40 right-0 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-96 h-64 rounded-full bg-violet-800/20 blur-3xl" />
        </div>

        {/* Floating decorative shapes */}
        {SHAPES.map((s, i) => (
          <div
            key={i}
            className="absolute opacity-20 animate-float"
            style={{ ...s.style, animationDelay: `${i * 0.7}s` }}
          >
            <div className={`text-${s.color}-400`}>{s.icon}</div>
          </div>
        ))}

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-600/10 text-violet-300 text-xs font-medium mb-8">
            <Zap size={12} />
            Powered by Fabric.js + Next.js
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Design posters{' '}
            <span className="gradient-text animate-gradient">that wow</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            A professional canvas-based poster editor — add text, images, and shapes. Style everything, export in high resolution. No account needed.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/editor"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold text-base hover:from-violet-500 hover:to-violet-400 transition-all shadow-xl shadow-violet-900/40 hover:shadow-violet-700/40 hover:-translate-y-0.5"
            >
              Start Designing
              <ArrowRight size={18} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-slate-300 font-semibold text-base hover:bg-white/5 hover:text-white transition-all"
            >
              See Features
            </a>
          </div>

          {/* Canvas size list */}
          <div className="mt-14 flex flex-wrap gap-2 justify-center">
            {CANVAS_SIZES.map((c) => (
              <span
                key={c.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400"
              >
                <span className="text-slate-300 font-medium">{c.label}</span>
                <span className="text-slate-600">·</span>
                {c.size}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to create
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              A full-featured design tool that runs entirely in your browser.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-5 hover:border-violet-500/30 hover:bg-white/[0.06] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 border border-violet-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-cyan-600/5 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to make your poster?
              </h2>
              <p className="text-slate-400 mb-8">
                Jump into the editor and start creating in seconds.
              </p>
              <Link
                href="/editor"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold hover:from-violet-500 hover:to-violet-400 transition-all shadow-xl shadow-violet-900/40 hover:-translate-y-0.5"
              >
                Open the Editor
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.05] py-8 px-6 text-center text-xs text-slate-600">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <span className="text-white font-bold text-[9px]">P</span>
          </div>
          <span className="font-semibold text-slate-500">PosterGen</span>
        </div>
        Built with Next.js · Fabric.js · Zustand · Tailwind CSS
      </footer>
    </div>
  );
}
