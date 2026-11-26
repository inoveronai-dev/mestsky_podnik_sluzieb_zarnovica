import Link from "next/link";
import { sk } from "@/lib/format";
import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden bg-gold">
      <Container className="relative py-8 sm:py-14">
        <nav aria-label="Omrvinky" className="text-sm font-bold">
          <Link href="/" className="underline decoration-2 underline-offset-4 hover:text-brand">Úvod</Link>
          {eyebrow ? (
            <>
              <span aria-hidden className="mx-2">/</span>
              <span>{eyebrow}</span>
            </>
          ) : null}
        </nav>
        <h1 className="mt-3 max-w-[20ch] text-[2.25rem] leading-[1] text-asphalt sm:text-5xl">{title}</h1>
        {lead ? <p className="measure mt-4 text-lg text-asphalt/85">{sk(lead)}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
      
    </div>
  );
}
