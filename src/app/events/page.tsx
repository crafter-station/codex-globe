import { EventsClient } from "@/components/events-client";
import { getCodexEvents } from "@/lib/luma-events";

export const revalidate = 86400;

export default async function EventsPage() {
  const { upcoming, past, source } = await getCodexEvents();
  return <EventsClient upcoming={upcoming} past={past} source={source} />;
}
