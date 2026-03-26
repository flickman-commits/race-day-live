import { notFound } from "next/navigation";
import { getRaceData } from "@/lib/data";
import RacePageClient from "./race-page-client";

interface PageProps {
  params: Promise<{ "race-slug": string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { "race-slug": slug } = await params;
  const data = await getRaceData(slug);
  if (!data) return {};

  return {
    title: `${data.raceName} Spectator Guide 2026 | Where to Watch, Track & Cheer`,
    description: `The complete spectator guide for ${data.raceName} 2026. Best spots to watch, live tracking, weather, street closures, and gifts for your runner.`,
  };
}

export default async function RacePage({ params }: PageProps) {
  const { "race-slug": slug } = await params;
  const data = await getRaceData(slug);

  if (!data) {
    notFound();
  }

  return <RacePageClient data={data} />;
}
