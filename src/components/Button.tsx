import Link from "next/link";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  newTab?: boolean;
  children: React.ReactNode;
};

const variants = {
  primary: {
    container: "bg-black hover:bg-gray-200",
    current: "text-white",
    next: "text-black",
  },
  secondary: {
    container: "bg-gray-200 hover:bg-black",
    current: "text-black",
    next: "text-white",
  },
};

export default function Button({
  href,
  variant = "primary",
  newTab = false,
  children,
}: ButtonProps) {
  const v = variants[variant];

  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`group relative inline-flex h-9 min-w-[110px] items-center justify-center overflow-hidden rounded-md px-4 text-sm font-medium transition-colors duration-300 ease-out motion-reduce:transition-none ${v.container}`}
    >
      {/* Invisible copy keeps the button sized to its label */}
      <span aria-hidden className="invisible">
        {children}
      </span>

      {/* Current label: rolls up and out on hover */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-full motion-reduce:transition-none ${v.current}`}
      >
        {children}
      </span>

      {/* Next label: slides in from below on hover */}
      <span
        aria-hidden
        className={`absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-300 ease-out group-hover:translate-y-0 motion-reduce:transition-none ${v.next}`}
      >
        {children}
      </span>
    </Link>
  );
}