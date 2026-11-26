import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="border-b border-line bg-white">
      <Container className="py-8 sm:py-10">
        {eyebrow ? <p className="text-sm font-semibold text-brand">{eyebrow}</p> : null}
        <h1 className="mt-1 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{lead}</p>
      </Container>
    </div>
  );
}
