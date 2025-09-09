

import { useLoaderData } from 'react-router-dom';
import EventsList from '../components/EventsList';

function Events() {

  const events = useLoaderData()
  return (
    <EventsList events={events} />
  );
}

export default Events;





//loader
export async function loader() {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    throw new Error("can't send request ");
  }

  const resData = await response.json();
  return resData.events;
}
