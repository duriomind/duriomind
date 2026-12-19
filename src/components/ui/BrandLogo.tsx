import Link from "next/link";
import { siteConfig } from "@/data/site-config";

interface BrandLogoProps {
  variant?: "primary" | "dark" | "cream" | "light" | "cobalt";
}

export function BrandLogo({ variant = "primary" }: BrandLogoProps) {
  const resolvedVariant =
    variant === "light"
      ? "primary"
      : variant === "cobalt"
        ? "dark"
        : variant;

  const isDark = resolvedVariant === "dark";

  const pillColor = isDark ? "#FFFFFF" : "#071B2B";
  const archColor = isDark ? "#FFFFFF" : "#19446A";
  const squareColor = "#6594AA";

  const textClass = isDark
    ? "text-[#FFFFFF] group-hover:text-[#FFFFFF]"
    : "text-[#071B2B] group-hover:text-[#11503F] transition-colors duration-200";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0 transition-opacity duration-180 hover:opacity-90"
      aria-label="Duriomind Home"
    >
      <span className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
        <svg
          viewBox="120 80 784 864"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full block"
          aria-hidden="true"
        >
          {/* Left vertical capsule pill */}
          <rect
            x="174"
            y="122"
            width="260"
            height="780"
            rx="130"
            fill={pillColor}
          />
          {/* Top-right quarter-ring arch */}
          <path
            d="M490 144C490 128 498 122 514 122C708 128 844 268 850 462C850 478 842 486 826 486H658C644 486 638 478 636 466C626 396 576 346 510 338C498 336 490 330 490 316V144Z"
            fill={archColor}
          />
          {/* Bottom-right rounded square */}
          <rect
            x="490"
            y="542"
            width="360"
            height="360"
            rx="46"
            fill={squareColor}
          />
        </svg>
      </span>
      <span className={`brand-wordmark text-[21px] leading-none -mt-[1px] ${textClass}`}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
