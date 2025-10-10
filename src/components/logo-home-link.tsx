import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoHomeLinkProps = {
  className?: string;
};

export function LogoHomeLink({ className }: LogoHomeLinkProps) {
  return (
    <Link
      aria-label="Back to Zeil home"
      className={cn(
        "inline-flex items-center justify-center rounded-xl border border-transparent bg-[#7F56FF] p-2 shadow-md shadow-[#7F56FF]/40 transition hover:border-[#7F56FF]/60 hover:bg-[#6C49E4]",
        className
      )}
      href="/"
    >
      <Image alt="Zeil logo" height={28} src="/zeil-logo.svg" width={28} />
    </Link>
  );
}
