import { FaFastBackward } from "react-icons/fa";
import { FaFastForward } from "react-icons/fa";
import { FaRegPlayCircle } from "react-icons/fa";
import { FaRegPauseCircle } from "react-icons/fa";
import { FaShuffle } from "react-icons/fa6";
import { FaVolumeUp } from "react-icons/fa";
import { FaVolumeMute } from "react-icons/fa";

const AudioControls = ({
  isPlaying,
  onPlayPauseClick,
  onPrevClick,
  onNextClick,
  isShuffled,
  onShuffleClick,
  isMuted,
  onMuteClick,
  trackProgress,
  trackDuration,
}) => {
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 w-full items-center mt-10 md:mt-5 md:pb-5">
      <div className="flex flex-col justify-center items-center md:items-start mt-5 md:mt-0">
        {/* track time current/full */}
        <p className="font-medium tracking-[2%]">
          {formatTime(trackProgress)} / {formatTime(trackDuration)}
        </p>
      </div>

      <figure className="flex justify-center items-center gap-8 md:gap-4 mt-5 md:mt-0">
        <button type="button" aria-label="Previous" onClick={onPrevClick}>
          <FaFastBackward className="text-3xl md:text-2xl" />
        </button>

        {isPlaying ? (
          <button type="button" aria-label="Pause" onClick={() => onPlayPauseClick(false)}>
            <FaRegPauseCircle className={`text-6xl md:text-5xl`} />
          </button>
        ) : (
          <button type="button" aria-label="Play" onClick={() => onPlayPauseClick(true)}>
            <FaRegPlayCircle className={`text-6xl md:text-5xl`} />
          </button>
        )}

        <button type="button" aria-label="Next" onClick={onNextClick}>
          <FaFastForward className="text-3xl md:text-2xl" />
        </button>

        <button type="button" aria-label="Shuffle" onClick={onShuffleClick} className={isShuffled ? "text-[#FF2A70]" : "text-white"}>
          <FaShuffle className="text-3xl md:text-2xl" />
        </button>
      </figure>

      <figure className="flex justify-center items-center w-full md:justify-end gap-4 mt-5 md:mt-0">
        {isMuted ? (
          <button type="button" aria-label="Unmute" onClick={() => onMuteClick(false)}>
            <FaVolumeMute className="text-4xl md:text-3xl" />
          </button>
        ) : (
          <button type="button" aria-label="Mute" onClick={() => onMuteClick(true)}>
            <FaVolumeUp className="text-4xl md:text-3xl" />
          </button>
        )}

        <div className="relative w-[40%]">
          <div className=" bg-[#FF2A70] h-1 "></div>
          <div className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 bg-white w-4.5 h-4.5 rounded-full"></div>
        </div>
      </figure>
    </section>
  );
};

export default AudioControls;
