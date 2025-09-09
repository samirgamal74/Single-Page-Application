import { redirect, useRouteLoaderData } from "react-router";
import EventItem from "../components/EventItem";

function EventDetail() {
  const data = useRouteLoaderData("event-detail");
  return <EventItem event={data.event} />;
}

export default EventDetail;

export async function loader({ params }) {
  const id = params.eventId;

  const response = await fetch("http://localhost:8080/events/" + id);

  if (!response.ok) {
    throw new Error("can't send request");
  }
  const resData = await response.json();
  return resData;
}

export async function action({ request, params }) {
  const eventId = params.eventId;
  const response = await fetch("http://localhost:8080/events/" + eventId, {
    method: request.method,
  });
  // console.log(request);

  if (!response.ok) {
    throw new Error("failed to send request");
  }
  return redirect("/events");
}
