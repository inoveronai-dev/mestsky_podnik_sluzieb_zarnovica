import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-extrabold">Stránka sa nenašla</h1>
      <p className="mt-3 max-w-xl text-muted">
        Adresa neexistuje. Pokračujte na úvod, oznamy alebo kontakt.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="rounded-[9px] bg-brand px-5 py-3 text-sm font-bold text-white">
          Úvod
        </Link>
        <Link href="/oznamy" className="rounded-[9px] border border-line bg-white px-5 py-3 text-sm font-bold">
          Oznamy
        </Link>
      </div>
    </Container>
  );
}
