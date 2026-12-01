"use client";

import { useState } from "react";
import { FaFacebookF, FaInstagram, FaSnapchatGhost } from "react-icons/fa";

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

          <h1 className="text-white text-2xl font-medium tracking-[7.5%] mt-4 uppercase">{currentOwner.name.split(" ")[0]}</h1>

          <p className="mt-2 text-white text-[18px] font-medium m-4 max-w-200">{currentOwner.content}</p>

          <div className="mt-6 flex flex-row justify-center gap-4 text-white">
            <div className="border border-white p-2 hover:text-[#FF2A70] hover:border-[#FF2A70] transition-colors duration-300 cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="border border-white p-2 hover:text-[#FF2A70] hover:border-[#FF2A70] transition-colors duration-300 cursor-pointer">
              <FaSnapchatGhost />
            </div>
            <div className="border border-white p-2 hover:text-[#FF2A70] hover:border-[#FF2A70] transition-colors duration-300 cursor-pointer">
              <FaInstagram />
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-4 text-white" aria-label="Vælg ejer">
            {testimonialData.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => setSlide(index)}
                aria-label={`Vis ${testimonial.name}`}
                aria-current={slide === index ? "true" : undefined}
                className={`h-5 w-5 cursor-pointer ${slide === index ? "bg-[#FF2A70]" : "bg-white"}`}
              />
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
