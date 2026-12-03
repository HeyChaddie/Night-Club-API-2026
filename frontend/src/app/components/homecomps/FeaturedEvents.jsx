"use client";

import { useState } from "react";
import Image from "next/image";
import FeaturedEventCard from "./FeaturedEventCard";
import SliderSquareBtns from "./SliderSquareBtns";

const FeaturedEvents = ({ filteredEvents }) => {
  const [activeFeaturedEvent, setActiveFeaturedEvent] = useState(0);
  const activeEvent = filteredEvents[activeFeaturedEvent];

  return (
    <section className="bg-black/60 bg-[url(/assets/bg/slider_bg_overlay.png)] bg-blend-overlay bg-cover px-8 py-20">
      <h2 className="block md:hidden font-medium text-[32px] text-center uppercase tracking-[7.5%]">Events of the Month</h2>
      <h2 className="hidden md:block font-medium text-[38px] text-center uppercase tracking-[7.5%]">Featured Events</h2>
      <Image src="/assets/bottom_line2.png" alt="Decorative bottom line" width={300} height={100} className="mx-auto pb-5" />

      <article className="flex flex-col justify-center items-center mt-4">
        {/* AI: Vejledning af responsivt layout - ét event på mobil og to på desktop */}
        <div className="w-full md:hidden">
          <FeaturedEventCard event={activeEvent} />
        </div>

        <div className="hidden md:grid grid-cols-2 gap-5 w-full max-w-300 mx-auto">
          {filteredEvents.map((event) => {
            return <FeaturedEventCard key={event.id} event={event} />;
          })}
        </div>

        <div className="flex gap-3 mt-6 md:hidden">
          {filteredEvents.map((event, index) => {
            return (
              <SliderSquareBtns
                key={event.id}
                activeFeaturedEvent={activeFeaturedEvent}
                setActiveFeaturedEvent={setActiveFeaturedEvent}
                relatedIndex={index}
              />
            );
          })}
        </div>
      </article>
    </section>
  );
};

export default FeaturedEvents;
