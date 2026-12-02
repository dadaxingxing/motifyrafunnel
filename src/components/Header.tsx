import Image from "next/image";
import Link from "next/link";
import Clock from "./Clock";

export default function Header() {
  return (
    <header className="flex h-12 items-center justify-between border-b border-gray-200 px-4 text-[10px] md:border-b-0">
      <Link href="/" aria-label="Motifyra home">
        <Image
          src="/motifyra-logo.svg"
          alt="Motifyra"
          width={120}
          height={24}
          priority
          unoptimized
          className="h-8 w-auto md:h-10"
        />
      </Link>
      <Clock />
    </header>
  );
}