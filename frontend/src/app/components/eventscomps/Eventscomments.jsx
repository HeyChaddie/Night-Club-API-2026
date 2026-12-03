import { Suspense } from "react";
import Commentbox from "./Commentbox";

const Eventscomments = ({ eventId }) => {
  return (
    <div className="max-w-[1400] text-white p-4 w-full">
      <Suspense fallback={<p>Loading Comments</p>} className="text-white">
        <h2 className="font-bold text-[26px] mb-5">COMMENTS</h2>
        <Commentdata eventId={eventId} />
        <h2 className="font-bold text-[26px] mb-5">LEAVE A COMMENT</h2>
        <Commentbox eventId={eventId} />
      </Suspense>
    </div>
  );
};

export default Eventscomments;

const Commentdata = async ({ eventId }) => {
  const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/comments", {
    method: "GET",
  });

  const data = await response.json();

  console.log("API RESPONSE:", data);
  {
    /* Ai har hjulpet med at kommentarerne skal filtreres efter hvilket event man vælger, så de rigtige kommentarer dukker op */
  }
  return data
    .filter((comment) => Number(comment.eventId) === Number(eventId))
    .map((eventcomments) => (
      <div key={eventcomments.id} className="flex flex-col gap-4 mb-[50px]">
        <p className="text-[16px] font-semibold">
          {eventcomments.name} -{" "}
          <span className="text-accent">
            Posted{" "}
            {new Date(eventcomments.date).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
            })}
            {" - "}
            {new Date(eventcomments.date).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </p>
        <p>{eventcomments.content}</p>
      </div>
    ));
};
