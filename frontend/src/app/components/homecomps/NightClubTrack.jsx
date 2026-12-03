"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import TrackProgress from "./TrackProgress";
import AudioControls from "./AudioControls";
import TracksGallery from "./TracksGallery";

// array til sange
const tracks = [
  {
    id: "1",
    title: "Black Box Funky",
    cover: "/assets/content-img/track1.jpg",
    audio: "/assets/media/black-box-funky.mp3",
  },
  {
    id: "2",
    title: "Euphoria",
    cover: "/assets/content-img/track2.jpg",
    audio: "/assets/media/euphoria.mp3",
  },
  {
    id: "3",
    title: "Fashion Red Tape",
    cover: "/assets/content-img/track4.jpg",
    audio: "/assets/media/fashion-red-tape.mp3",
  },
  {
    id: "4",
    title: "Euphoria 2",
    cover: "/assets/content-img/track5.jpg",
    audio: "/assets/media/euphoria.mp3",
  },
  {
    id: "5",
    title: "Black Box Funky 2",
    cover: "/assets/content-img/track1.jpg",
    audio: "/assets/media/black-box-funky.mp3",
  },
  {
    id: "6",
    title: "Fashion Red Tape 2",
    cover: "/assets/content-img/track4.jpg",
    audio: "/assets/media/fashion-red-tape.mp3",
  },
];

const NightClubTrack = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [trackProgress, setTrackProgress] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isShuffled, setIsShuffled] = useState(false);
  const audioRef = useRef(null);

  const updateProgressBar = () => {
    setTrackProgress(audioRef.current.currentTime);
  };

  const updateDuration = () => {
    setTrackDuration(audioRef.current.duration);
  };

  // funktion til at kunne spole/flytte markøren på progress baren (kaldes 'seek' eller 'scrub')
  const seekTrack = (newTime) => {
    audioRef.current.currentTime = newTime;
    setTrackProgress(newTime);
  };

  // if: hvis index er lig med 0 (den første sang), skal der skiftes til det sidste index i array'et.
  // else: hvis index er større end 0, skal der trækkes 1 fra (skiftes til forrige sang).
  const toPrevTrack = () => {
    if (trackIndex === 0) {
      setTrackIndex(tracks.length - 1);
    } else {
      setTrackIndex(trackIndex - 1);
    }
    setIsPlaying(true);
  };

  // if: hvis index er lig med det sidste index i array'et, så skal der skiftes til index 0 (den første sang)
  // else: hvis index IKKE er lig med det sidste index i array'et, skal der lægges 1 til (én sang frem).
  const toNextTrack = () => {
    if (isShuffled) {
      const randomTrack = Math.floor(Math.random() * tracks.length);
      setTrackIndex(randomTrack);
      console.log(randomTrack);
    } else {
      if (trackIndex === tracks.length - 1) {
        setTrackIndex(0);
      } else {
        setTrackIndex(trackIndex + 1);
      }
    }
    setIsPlaying(true);
  };

  // useEffect bruges for at synkronisere state med musikken/audio-elementet.
  // State har ikke noget med musikken/audio at gøre, den styrer knappens tilstand/ændring fra play til pause.
  // Derfor bruges useEffect til at synkronisere, så musikken starter/stopper, når state ændres/der klikkes på knappen.
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, trackIndex]);

  const shuffle = () => {
    if (isShuffled === true) {
      setIsShuffled(false);
    } else {
      setIsShuffled(true);
    }
  };

  // Progress-baren virkede ikke før man afspillede en sang. Denne useEffect med readyState kan løse det problem.
  // readyState er en indbygget audio-property, der fortæller, hvor meget browseren har indlæst.
  useEffect(() => {
    if (audioRef.current.readyState >= 1) {
      updateDuration();
    }
  }, []);

  const changeVolume = (newVolume) => {
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  };

  return (
    <section className="flex justify-center">
      <div className="max-w-[1400px] flex flex-col justify-center items-center bg-black text-white py-10">
        <header className="flex flex-col justify-center items-center">
          <h2 className="uppercase text-[32px] font-medium tracking-[7.5%]">Night Club Track</h2>
          <Image src="/assets/bottom_line2.png" alt="Pink bottom line" width={100} height={100} className="w-80" />
        </header>
        <figure className="grid grid-cols-1 justify-center items-center md:grid-cols-[1fr_3fr] w-full md:px-20 md:mt-10">
          <Image
            src={tracks[trackIndex].cover}
            alt={tracks[trackIndex].title}
            width={100}
            height={100}
            className="hidden md:block w-full h-auto md:self-end"
          />

          <div className="min-w-0 md:pl-8">
            <TrackProgress
              title={tracks[trackIndex].title}
              trackProgress={trackProgress}
              trackDuration={trackDuration}
              onSeek={seekTrack}
            />

            <audio
              src={tracks[trackIndex].audio}
              ref={audioRef}
              muted={isMuted}
              onTimeUpdate={updateProgressBar}
              onLoadedMetadata={updateDuration}
              preload="metadata"
            >
              <p>Oh no! Your browser does not support the audio element.</p>
            </audio>

            <AudioControls
              isPlaying={isPlaying}
              onPlayPauseClick={setIsPlaying}
              onPrevClick={toPrevTrack}
              onNextClick={toNextTrack}
              isShuffled={isShuffled}
              onShuffleClick={shuffle}
              isMuted={isMuted}
              onMuteClick={setIsMuted}
              trackProgress={trackProgress}
              trackDuration={trackDuration}
              volume={volume}
              onVolumeChange={changeVolume}
            />
          </div>

          <TracksGallery tracks={tracks} />
        </figure>
      </div>
    </section>
  );
};

export default NightClubTrack;

// icon: music_loader.gif (noget suspense/fallback når der skiftes mellem sange?), Play_btn.svg, Play.svg
// loader: madbars.gif
