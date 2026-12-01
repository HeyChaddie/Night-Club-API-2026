"use client";

import { useState } from "react";
import { IoCaretBack } from "react-icons/io5";
import { IoCaretForward } from "react-icons/io5";
import Image from "next/image";

const TracksGallery = ({ tracks }) => {
  const [galleryIndex, setGalleryIndex] = useState(0);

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
        {galleryTracks.map((track, index) => (
          <Image
            key={track.id}
            src={track.cover}
            alt={track.title}
            width={100}
            height={100}
            className={`w-full shrink-0 md:w-1/5 ${index === 2 ? "block" : "hidden md:block"}`}
          />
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
