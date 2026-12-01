import Image from "next/image";

const brands = [
  {
    name: "Cross Bible",
    icon: "/crossbible-logo.svg",
    wordmark: "/CrossBible_Wordmark.svg",
    iconWidth: 20,
    wordmarkWidth: 115,
  },
  {
    name: "Lorica",
    icon: "/lorical-logo.svg",
    wordmark: "/lorica-title.svg",
    iconWidth: 18,
    wordmarkWidth: 67,
  },
  {
    name: "Pixley AI",
    icon: "/pixley-logo.svg",
    wordmark: "/pixley-title.svg",
    iconWidth: 17,
    wordmarkWidth: 71,
  },
];

export default function TrustedBy() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm">Trusted by</p>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-5">
        {brands.map((brand) => (
          <div key={brand.name} className="flex items-center gap-2">
            <Image
              src={brand.icon}
              alt=""
              width={brand.iconWidth}
              height={20}
              unoptimized
              className="h-5 w-auto"
            />
            <Image
              src={brand.wordmark}
              alt={brand.name}
              width={brand.wordmarkWidth}
              height={20}
              unoptimized
              className="h-4 w-auto"
            />
          </div>
        ))}
      </div>
    </div>
  );
}