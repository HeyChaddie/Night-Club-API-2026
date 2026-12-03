"use client";

import { useState } from "react";
import { FaFacebookF, FaInstagram, FaSnapchatGhost } from "react-icons/fa";

// AI: Vejledning til at lave API-kald, samt rette props

export default function Ejere({ testimonialData }) {
  const [slide, setSlide] = useState(0);
  const currentOwner = testimonialData[slide];

  function showPrevious() {
    setSlide((current) => (current - 1 + testimonialData.length) % testimonialData.length);
  }

  function showNext() {
    setSlide((current) => (current + 1) % testimonialData.length);
  }

  return (
    <>
      <section
        aria-label="ejere"
        className="relative isolate flex flex-col items-center gap-4 bg-[url('/assets/bg/footerbg.jpg')] bg-cover bg-center bg-no-repeat py-20"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-black/75" />
        <article className="relative z-10 ml-10 mr-10 px-4 text-center text-lg">
          <img
            src={`https://night-club-api-2026-dqsb.onrender.com${currentOwner.asset.url}`}
            alt={currentOwner.asset.alt}
            width={currentOwner.asset.width}
            height={currentOwner.asset.height}
            className="mx-auto max-w-full"
          />
          <h1 className="text-2xl font-medium tracking-[7.5%] mt-4 uppercase">{currentOwner.name.split(" ")[0]}</h1>
          <p className="mt-2 md:text-lg font-medium m-4 max-w-200">{currentOwner.content}</p>
          <div className="mt-6 flex flex-row justify-center gap-4">
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaSnapchatGhost />
            </div>
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaInstagram />
            </div>
          </div>
          {/* Der er blevet sparret med AI i forhold til hvordan jeg låner knapperne og sætter dem ind */}
          <div className="mt-10 flex justify-center gap-4" aria-label="Vælg ejer">
            {testimonialData.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => setSlide(index)}
                aria-label={`Vis ${testimonial.name}`}
                aria-current={slide === index ? "true" : undefined}
                className={`h-5 w-5 cursor-pointer ${slide === index ? "bg-accent" : "bg-white"}`}
              />
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
