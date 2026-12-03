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
  volume,
  onVolumeChange,
}) => {
  // AI: Forklaring af formatTime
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
        <p className="font-medium text-lg tracking-[2%]">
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

        <button type="button" aria-label="Shuffle" onClick={onShuffleClick} className={isShuffled ? "text-accent" : "text-white"}>
          <FaShuffle className="text-3xl md:text-2xl" />
        </button>
      </figure>

      {/* AI: Vejledning til mute-funktionalitet */}
      <figure className="flex justify-center items-center w-full md:justify-end gap-4 mt-5 md:mt-0">
        {isMuted || volume === 0 ? (
          <button type="button" aria-label="Unmute" onClick={() => onMuteClick(false)}>
            <FaVolumeMute className="text-4xl md:text-3xl" />
          </button>
        ) : (
          <button type="button" aria-label="Mute" onClick={() => onMuteClick(true)}>
            <FaVolumeUp className="text-4xl md:text-3xl" />
          </button>
        )}

        <input
          type="range"
          min={0}
          max={1}
          value={isMuted ? 0 : volume}
          step={0.01}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          className="appearance-none w-[40%] [&::-webkit-slider-runnable-track]:appearance-none [&::-webkit-slider-runnable-track]:bg-accent [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:w-4.5 [&::-webkit-slider-thumb]:h-4.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:-mt-1.75 [&::-moz-range-track]:bg-accent [&::-moz-range-track]:h-1 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:w-4.5 [&::-moz-range-thumb]:h-4.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0"
        />
      </figure>
    </section>
  );
};

export default AudioControls;
