import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { NewsList } from "@/components/NewsList";
import { PageHeader } from "@/components/PageHeader";
import { announcements } from "@/lib/announcements";

export const metadata: Metadata = {
  title: "Oznamy",
  description: "Oznamy Mestského podniku služieb Žarnovica: odpad, zberný dvor, zimná údržba, služby a kariéra.",
};

export default function AnnouncementsPage() {
  return (
    <>
      <PageHeader eyebrow="Oznamy" title="Oznamy" lead="Novinky o zvoze, zbernom dvore, zimnej údržbe a službách podniku." />
      <Container className="py-10 lg:py-16">
        <NewsList items={announcements} />
      </Container>
    </>
  );
}
