export const metadata = {
  title: "Contact — Visual Communication Student",
  description: "Get in touch with me.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <div className="mb-16">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">
          Contact
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Get in Touch
        </h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-zinc-500">
          Have a project in mind or just want to say hello? I&apos;d love to
          hear from you.
        </p>
      </div>

      <form className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-700"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="mt-2 block w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="mt-2 block w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none"
              placeholder="your@email.com"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-zinc-700"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-2 block w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none resize-y"
            placeholder="Tell me about your project..."
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-zinc-900 px-10 py-3 text-sm font-medium text-white transition-all hover:bg-zinc-700"
        >
          Send Message
        </button>
      </form>

      <div className="mt-16 border-t border-zinc-100 pt-8">
        <p className="text-sm text-zinc-500">
          Or reach me directly at{" "}
          <a
            href="mailto:hello@example.com"
            className="font-medium text-zinc-900 underline underline-offset-2 transition-colors hover:text-zinc-600"
          >
            hello@example.com
          </a>
        </p>
      </div>
    </div>
  );
}
