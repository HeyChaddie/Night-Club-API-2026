import FeaturedEvents from "./FeaturedEvents";

// AI: AI foreslog at samle API-kaldet separat i denne komponent, og returnere FeaturedEvents

async function FeaturedEventsList() {
  const featuredEvents = await getFeaturedEvents();

  const filteredEvents = featuredEvents.filter((event) => {
    console.log(featuredEvents);
    return event.isFeatured === true;
  });

  return <FeaturedEvents filteredEvents={filteredEvents} />;
}

const getFeaturedEvents = async () => {
  const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/events");

  const featuredEventData = await response.json();

  return featuredEventData;
};

export default FeaturedEventsList;
