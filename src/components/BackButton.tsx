import Link from "next/link";

type BackButtonProps = {
  href?: string;
};

export default function BackButton({ href = "/" }: BackButtonProps) {
  return (
    <Link
      href={href}
      aria-label="Back"
      className="inline-flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-black shadow-md transition-transform duration-300 hover:-translate-x-0.5 md:size-12 md:shadow-lg"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5 md:size-6"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
    </Link>
  );
}