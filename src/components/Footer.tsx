import { SocialLink } from "@/types";

const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com", icon: "GH" },
  { label: "Behance", url: "https://behance.net", icon: "Be" },
  { label: "LinkedIn", url: "https://linkedin.com", icon: "Li" },
  { label: "Instagram", url: "https://instagram.com", icon: "Ig" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-zinc-50">
      <div className="mx-auto max-w-5xl flex flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Visual Communication Student
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-900"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
