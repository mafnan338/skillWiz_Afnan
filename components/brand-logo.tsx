import Image from "next/image";

type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-xl bg-white px-2 py-1 shadow-sm ${className}`}
    >
      <Image
        src="/images/logo.png"
        alt=""
        width={180}
        height={90}
        priority
        className="h-11 w-auto object-contain sm:h-12 lg:h-16"
      />
      <span className="flex min-w-0 flex-col justify-center leading-none">
        <span className="text-[20px] font-extrabold tracking-tight text-[#69226F] sm:text-[26px] lg:text-[36px]">
          SkillKwiz
        </span>
        <span className="mt-1 text-[11px] font-medium text-black sm:text-[14px] lg:text-[22px]">
          How much do you know?
        </span>
      </span>
    </span>
  );
}
