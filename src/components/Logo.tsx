import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  locale: string;
  showText?: boolean;
}

export default function Logo({ locale, showText = true }: LogoProps) {
  return (
    <Link href={`/${locale}`} className="flex items-center gap-2">
      <Image
        src="/logo-mark.png"
        alt="Sa7ti"
        width={36}
        height={36}
      />
      {showText && (
        <span className="text-xl font-bold text-ink">
          Sa<span className="text-mint">7</span>ti
        </span>
      )}
    </Link>
  );
}
