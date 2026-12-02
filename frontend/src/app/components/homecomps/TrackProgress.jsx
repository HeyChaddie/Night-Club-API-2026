const TrackProgress = ({ title, trackProgress, trackDuration, onSeek }) => {
  return (
    <section className="flex flex-col justify-center items-center w-full">
      <h3 className="flex uppercase text-[20px] md:text-2xl font-medium tracking-[2%] mt-10 md:self-start">{title}</h3>

      {/* AI: Forslag til brug af inputfelt, samt styling af dette */}
      <input
        type="range"
        min={0}
        max={trackDuration}
        value={trackProgress}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="appearance-none w-[80%] md:w-full mt-5 [&::-webkit-slider-runnable-track]:appearance-none [&::-webkit-slider-runnable-track]:bg-accent [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:-mt-2.5 [&::-moz-range-track]:bg-accent [&::-moz-range-track]:h-1 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0"
      />
    </section>
  );
};

export default TrackProgress;
