import { catalogMuseums } from "../catalog";
import MuseumDirectory from "./MuseumDirectory";
import SiteHeader from "../components/SiteHeader";

export default async function MuseumsPage({ searchParams }: { searchParams: Promise<{ query?: string }> }) {
  const { query = "" } = await searchParams;
  return (
    <main>
      <SiteHeader active="museums" />
      <MuseumDirectory museums={catalogMuseums} initialQuery={query} />
    </main>
  );
}
