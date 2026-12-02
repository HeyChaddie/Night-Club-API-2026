"use client";

import { useState } from "react";
import { IoCaretBack } from "react-icons/io5";
import { IoCaretForward } from "react-icons/io5";
import { FaRegPlayCircle } from "react-icons/fa";
import Image from "next/image";

const TracksGallery = ({ tracks, playSelectedTrack }) => {
  const [galleryIndex, setGalleryIndex] = useState(0);

  // AI: Vejledning til og forklaring af logikken bag cirkulær navigation i galleriet
  const prevTrackGallery = () => {
    if (galleryIndex === 0) {
      setGalleryIndex(tracks.length - 1);
    } else {
      setGalleryIndex(galleryIndex - 1);
    }
  };

  const nextTrackGallery = () => {
    if (galleryIndex === tracks.length - 1) {
      setGalleryIndex(0);
    } else {
      setGalleryIndex(galleryIndex + 1);
    }
  };

  const galleryTracks = [...tracks.slice(galleryIndex), ...tracks.slice(0, galleryIndex)];

  return (
    <figure className="relative grid grid-cols-2 md:grid-cols-1 md:col-span-2 items-center gap-2.5 mt-10 md:mt-0">
      <article className="flex w-full min-w-0 overflow-hidden col-span-2 row-start-1 md:col-span-1 md:col-start-1">
        {/* AI: Vejledning til visning af ét cover på mobil og fem på desktop */}
        {galleryTracks.map((track, index) => (
          <div key={track.id} className={`relative w-full shrink-0 md:w-1/5 ${index === 2 ? "block" : "hidden md:block"}`}>
            <Image src={track.cover} alt={track.title} width={100} height={100} className="w-full" />
            {/* AI: Vejledning til fremhævelse af det midterste track */}
            {index === 2 && (
              <div className="absolute inset-0 bg-black/30 overflow-hidden w-full flex flex-col">
                <div className="absolute bg-accent p-10 rotate-45 top-5 left-5 -translate-15"></div>

                <button aria-label={`Play ${track.title}`} onClick={() => playSelectedTrack(track.id)} className="relative w-full h-full">
                  <FaRegPlayCircle className="absolute inset-0 m-auto text-5xl text-accent cursor-pointer" />
                </button>

                <div className="bg-black mt-auto text-center py-2 translate-y-10t">
                  <h3 className="uppercase font-medium max-w-[50%] mx-auto truncate">{track.title}</h3>
                </div>

                <div className="absolute bg-accent p-10 rotate-45 bottom-5 right-5 translate-15"></div>
              </div>
            )}
          </div>
        ))}
      </article>

      <button
        type="button"
        onClick={prevTrackGallery}
        className="flex justify-center items-center w-12 h-12 border-2 justify-self-end md:absolute md:right-full md:mr-2.5"
      >
        <IoCaretBack className="text-3xl" />
      </button>

      <button
        type="button"
        onClick={nextTrackGallery}
        className="flex justify-center items-center w-12 h-12 border-2 justify-self-start md:absolute md:left-full md:ml-2.5"
      >
        <IoCaretForward className="text-3xl" />
      </button>
    </figure>
  );
};

export default TracksGallery;
