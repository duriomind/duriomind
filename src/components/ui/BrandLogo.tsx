import Link from "next/link";
import { siteConfig } from "@/data/site-config";

interface BrandLogoProps {
  variant?: "light" | "dark" | "orange" | "cobalt";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const boxClass =
    variant === "cobalt"
      ? "w-[30px] h-[30px] rounded-[8px] bg-[#0C2359]/85 border border-[#F5EFE0]/30 flex items-center justify-center p-[5px] shrink-0 text-[#F5EFE0]"
      : variant === "orange"
        ? "w-[30px] h-[30px] rounded-[8px] bg-[#EA580C] flex items-center justify-center p-[5px] shrink-0 text-[#F9FCFB]"
        : variant === "dark"
          ? "w-[30px] h-[30px] rounded-[8px] bg-[#F2F2F2]/10 border border-[#F2F2F2]/20 flex items-center justify-center p-[5px] shrink-0 text-[#F2F2F2]"
          : "w-[30px] h-[30px] rounded-[8px] bg-[#282914] flex items-center justify-center p-[5px] shrink-0 text-[#F2F2F2]";

  const textClass =
    variant === "cobalt"
      ? "text-[#F5EFE0]"
      : variant === "orange"
        ? "text-[#EA580C]"
        : variant === "dark"
          ? "text-[#F2F2F2]"
          : "text-[#282914]";

  return (
    <Link
      href="#"
      className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0 transition-opacity duration-180 hover:opacity-85"
      aria-label="Duriomind Home"
    >
      <span className={boxClass}>
        <svg
          viewBox="112 132 759 759"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <path
            d="M668.756 182V229.072C668.756 235.253 667.61 241.375 665.383 247.087C663.157 252.795 659.893 257.984 655.779 262.358C651.661 266.729 646.776 270.195 641.402 272.561C636.025 274.926 630.262 276.144 624.443 276.144H447.178C388.416 276.144 332.059 300.94 290.507 345.078C248.955 389.217 225.611 449.079 225.61 511.5C225.61 542.408 231.342 573.013 242.477 601.568C253.611 630.123 269.932 656.068 290.507 677.923C311.081 699.778 335.506 717.114 362.388 728.942C389.27 740.769 418.082 746.856 447.178 746.856H624.43C630.249 746.854 636.015 748.071 641.392 750.435C646.769 752.8 651.658 756.267 655.772 760.638C659.89 765.01 663.153 770.199 665.383 775.911C667.61 781.623 668.756 787.745 668.756 793.928V841L447.188 841C406.454 841 366.118 832.477 328.484 815.918C290.85 799.359 256.655 775.088 227.851 744.492C199.047 713.894 176.199 677.571 160.611 637.594C145.023 597.617 137 554.77 137 511.5C137 424.113 169.68 340.302 227.852 278.509C286.023 216.716 364.921 182 447.188 182L668.756 182Z"
            fill="currentColor"
          />
          <path
            d="M314.23 511.5C314.23 474.048 328.236 438.131 353.166 411.651C378.096 385.168 411.908 370.291 447.164 370.291H668.749C692.255 370.291 714.794 360.371 731.414 342.717C748.034 325.062 757.373 301.117 757.373 276.147V182.003H846V276.144C846 326.079 827.326 373.97 794.086 409.283C760.842 444.592 715.758 464.428 668.749 464.428H447.171C435.418 464.428 424.147 469.388 415.836 478.214C407.526 487.043 402.857 499.016 402.857 511.5C402.857 523.984 407.526 535.957 415.836 544.785C424.147 553.613 435.418 558.572 447.171 558.572H668.749C715.758 558.572 760.842 578.409 794.086 613.719C827.326 649.029 846 696.92 846 746.856V841H757.36V746.856C757.36 721.891 748.024 697.948 731.407 680.294C714.791 662.64 692.252 652.72 668.749 652.716H447.171C429.713 652.717 412.425 649.065 396.296 641.968C380.166 634.872 365.511 624.47 353.166 611.357C340.821 598.243 331.029 582.676 324.348 565.542C317.668 548.408 314.23 530.045 314.23 511.5Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className={`brand-wordmark text-[21px] leading-none -mt-[1px] ${textClass}`}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
