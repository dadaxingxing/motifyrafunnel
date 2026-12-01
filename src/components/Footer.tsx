import Link from "next/link";

const socials = [
  { label: "X", href: "https://x.com/motifyra" },
  { label: "Instagram", href: "https://instagram.com/motifyra" },
  { label: "LinkedIn", href: "https://linkedin.com/company/motifyra" },
];

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-gray-200 px-4 py-4 text-[10px]">
      <nav className="flex gap-3">
        {socials.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {s.label}
          </Link>
        ))}
      </nav>
      <span>@motifyra</span>
    </footer>
  );
}