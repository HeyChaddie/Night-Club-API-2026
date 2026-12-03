"use client";

import { useState } from "react";
import { IoCaretBack } from "react-icons/io5";
import { IoCaretForward } from "react-icons/io5";

export default function LatestVideo() {
  const [slide, setSlide] = useState(0);

  const videos = ["/assets/media/video-crowd.mp4", "/assets/media/video-dj-crowd-2.mp4", "/assets/media/video-dj-crowd1.mp4"];

  return (
    <section className="bg-black flex flex-col items-center py-20">
      <h2 className="text-[32px] md:text-[38px] tracking-[7.5%] font-medium">LATEST VIDEO</h2>

      <img src="/assets/bottom_line2.png" alt="Pink bottom line" className="pb-5" />

      <div className="mx-8 w-full max-w-4xl overflow-hidden">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${slide * 100}%)` }}>
          {videos.map((video) => (
            <video key={video} src={video} controls className="w-full flex-shrink-0" />
          ))}
        </div>
      </div>

      <div className="flex gap-8 mt-6">
        <button onClick={() => setSlide((slide - 1 + 3) % 3)} className="flex justify-center items-center w-12 h-12 border-2">
          <IoCaretBack className="text-3xl" />
        </button>

        <button onClick={() => setSlide((slide + 1) % 3)} className="flex justify-center items-center w-12 h-12 border-2">
          <IoCaretForward className="text-3xl" />
        </button>
      </div>
    </section>
  );
}
