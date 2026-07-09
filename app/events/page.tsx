import { getAllEvents } from "@/lib/apiUrls";
import EventsPage from "@/views/EventsPage";

const eventsData = async () => {
  const res = await getAllEvents();
  const data = res.data;
  return data
}

export default async function Events() {
  const data = await eventsData()
  // console.log(data)
  return <EventsPage eventsData={data} />;
}
