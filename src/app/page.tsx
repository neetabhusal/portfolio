import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">
          Visual Communication Student
        </p>
        <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
          Creating meaningful
          <br />
          visual stories.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-500">
          I&apos;m a design student passionate about branding, editorial layout,
          typography, and motion design. This is my space to share the work
          I&apos;m proud of.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-zinc-900 px-8 py-3 text-sm font-medium text-white transition-all hover:bg-zinc-700"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-zinc-300 px-8 py-3 text-sm font-medium text-zinc-700 transition-all hover:border-zinc-900 hover:text-zinc-900"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <section className="border-t border-zinc-100 py-20">
        <div className="grid gap-12 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-400">
              Focus
            </h3>
            <p className="mt-3 text-zinc-600 leading-relaxed">
              Branding &amp; identity, editorial design, typography, motion
              graphics, and UI/UX.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-400">
              Tools
            </h3>
            <p className="mt-3 text-zinc-600 leading-relaxed">
              Figma, Illustrator, InDesign, After Effects, Photoshop, Lightroom.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-400">
              Currently
            </h3>
            <p className="mt-3 text-zinc-600 leading-relaxed">
              Exploring experimental typography and building my thesis project
              on design systems.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
