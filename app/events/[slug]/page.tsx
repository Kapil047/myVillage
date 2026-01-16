import EventDetailPage from "@/views/EventDetailPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventDetail({ params }: PageProps) {
  const { slug } = await params;
  return <EventDetailPage slug={slug} />;
}
