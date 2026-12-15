import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  tone?: "light" | "dark";
  showTagline?: boolean;
  subBrand?: string;
  href?: string;
  className?: string;
};

export default function Logo({
  tone = "dark",
  showTagline = true,
  subBrand,
  href = "/",
  className = "",
}: LogoProps) {
  const isLight = tone === "light";
  const textColor = isLight ? "text-white" : "text-forest";
  const subColor = isLight ? "text-sage" : "text-primary";
  const displayTagline = subBrand ? subBrand : "ECO INNOVATIONS";

  return (
    <Link
      href={href}
      aria-label="VERDANTINO Eco Innovations home"
      className={`group inline-flex items-center gap-3 transition ${className}`}
    >
      <div
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl p-1.5 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "border border-white/15 bg-sage backdrop-blur-sm"
            : "border border-forest/10 bg-forest/1"
        }`}
      >
        <Image
          src="/images/logo.png"
          alt="VERDANTINO Eco Innovations icon"
          width={60}
          height={60}
          priority
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-2">
          <span
            className={`font-serif text-xl font-semibold tracking-[0.22em] leading-tight transition-colors ${textColor}`}
          >
            VERDANTINO
          </span>
          {subBrand && (
            <span className="hidden sm:inline-flex rounded bg-white/20 px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase text-white">
              {subBrand}
            </span>
          )}
        </div>
        {showTagline && (
          <span
            className={`text-[9px] font-semibold tracking-[0.32em] uppercase transition-colors ${subColor}`}
          >
            {displayTagline}
          </span>
        )}
      </div>
    </Link>
  );
}
