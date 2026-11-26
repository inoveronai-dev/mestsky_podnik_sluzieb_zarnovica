import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-extrabold lg:text-4xl">Stránka sa nenašla</h1>
      <p className="measure mt-3 text-muted">Adresa neexistuje. Pokračujte na úvod, zvozový kalendár alebo kontakt.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Úvod</Link>
        <Link href="/odpady#kalendar" className="inline-flex min-h-12 items-center rounded-xl border border-line bg-white px-5 font-bold">Zvozový kalendár</Link>
      </div>
    </Container>
  );
}
