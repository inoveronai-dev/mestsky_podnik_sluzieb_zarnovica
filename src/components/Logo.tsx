import Image from "next/image";
import { company } from "@/lib/site";

export function Logo({ size = "md", tone = "light" }: { size?: "md" | "lg"; tone?: "light" | "dark" }) {
  const large = size === "lg";
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Image
        src="/images/logo.png"
        alt=""
        width={156}
        height={180}
        className={large ? "h-14 w-auto" : "h-10 w-auto sm:h-11"}
        priority={!large}
      />
      <span
        className={`display font-extrabold uppercase leading-[1.02] tracking-[0.01em] ${tone === "dark" ? "text-white" : "text-ink"} ${
          large ? "text-[19px]" : "text-[14px] sm:text-[17px]"
        }`}
      >
        <span className="block whitespace-nowrap">Mestský podnik</span>
        <span className={`block whitespace-nowrap ${tone === "dark" ? "text-gold" : "text-brand"}`}>služieb Žarnovica</span>
      </span>
      <span className="sr-only">{company.legalName}</span>
    </span>
  );
}
