import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  tone?: "light" | "dark";
  showTagline?: boolean;
  subBrand?: string;
  href?: string;
  size?: "default" | "compact";
  className?: string;
};

export default function Logo({
  tone = "dark",
  showTagline = true,
  subBrand,
  href = "/",
  size = "default",
  className = "",
}: LogoProps) {
  const isLight = tone === "light";
  const isCompact = size === "compact";
  const textColor = isLight ? "text-white" : "text-forest";
  const subColor = isLight ? "text-sage" : "text-primary";
  const displayTagline = subBrand ? subBrand : "ECO INNOVATIONS";

  return (
    <Link
      href={href}
      aria-label="VERDANTINO Eco Innovations home"
      className={`group inline-flex max-w-full items-center gap-3 transition ${className}`}
    >
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-xl p-1.5 transition-transform duration-300 group-hover:scale-105 ${
          isCompact ? "h-10 w-10" : "h-12 w-12"
        } ${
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
      <div className="flex min-w-0 flex-col text-left">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={`font-serif font-semibold leading-tight transition-colors ${
              isCompact
                ? "text-lg tracking-[0.16em]"
                : "text-xl tracking-[0.22em]"
            } ${textColor}`}
          >
            VERDANTINO
          </span>
          {subBrand && (
            <span
              className={`${
                isCompact ? "inline-flex" : "hidden sm:inline-flex"
              } shrink-0 rounded bg-white/20 px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase text-white`}
            >
              {subBrand}
            </span>
          )}
        </div>
        {showTagline && (
          <span
            className={`text-[9px] font-semibold tracking-[0.28em] uppercase transition-colors ${subColor}`}
          >
            {displayTagline}
          </span>
        )}
      </div>
    </Link>
  );
}
