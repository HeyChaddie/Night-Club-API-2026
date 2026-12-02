const TrackProgress = ({ title, trackProgress, trackDuration, onSeek }) => {
  //   const progressPercentage = trackDuration > 0 ? (trackProgress / trackDuration) * 100 : 0;

  return (
    <section className="flex flex-col justify-center items-center w-full">
      <h3 className="flex uppercase text-[20px] font-medium tracking-[2%] mt-10 md:self-start">{title}</h3>

      {/* progress bar */}
      <input
        type="range"
        min={0}
        max={trackDuration}
        value={trackProgress}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="appearance-none w-[80%] md:w-full mt-5 [&::-webkit-slider-runnable-track]:appearance-none [&::-webkit-slider-runnable-track]:bg-[#FF2A70] [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:-mt-2.5 [&::-moz-range-track]:bg-[#FF2A70] [&::-moz-range-track]:h-1 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0"
      />

      {/* track progress - skal nok erstattes af input="range" */}
      {/* <figure className="relative w-[80%] md:w-full mt-10">
        <div className=" bg-[#FF2A70] h-1"></div>
        <div
          style={{ left: `${progressPercentage}%` }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white w-6 h-6 rounded-full"
        ></div>
      </figure> */}
    </section>
  );
};

export default TrackProgress;
