import Link from "next/link";

const socials = [
  { label: "X", href: "https://x.com/motifyra" },
  { label: "Instagram", href: "https://instagram.com/motifyra" },
  { label: "LinkedIn", href: "https://linkedin.com/company/motifyra" },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const linkClass = "hover:underline text-[.625rem] md:text-[1rem]";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-gray-200 px-4 py-4 text-[10px] md:border-t-0">
      <nav className="flex gap-3">
        {socials.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {s.label}
          </Link>
        ))}
      </nav>

      <nav className="flex gap-3">
        {legal.map((l) => (
          <Link key={l.label} href={l.href} className={linkClass}>
            {l.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}