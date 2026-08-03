import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/avinya-logo.png"
      alt="Avinya"
      width={589}
      height={466}
      priority
      className={`h-11 w-auto sm:h-[52px] ${className}`}
    />
  );
}
