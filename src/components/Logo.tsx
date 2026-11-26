import Image from "next/image";
import { company } from "@/lib/site";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const large = size === "lg";
  return (
    <span className={`flex min-w-0 items-center ${large ? "gap-2.5 sm:gap-3" : "gap-2.5"}`}>
      <Image
        src="/images/logo.png"
        alt=""
        width={156}
        height={180}
        className={large ? "h-11 w-auto sm:h-14" : "h-10 w-auto"}
        priority={large}
      />
      <span
        className={`font-extrabold leading-[1.12] tracking-tight text-ink ${
          large ? "text-[14px] sm:text-[17px]" : "text-[13px]"
        }`}
      >
        Mestský podnik
        <span className="block">služieb Žarnovica</span>
      </span>
      <span className="sr-only">{company.legalName}</span>
    </span>
  );
}
