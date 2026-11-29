const TrackProgress = ({ title, trackProgress, trackDuration, onSeek }) => {
  const progressPercentage = trackDuration > 0 ? (trackProgress / trackDuration) * 100 : 0;
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <section className="flex flex-col justify-center items-center w-full">
      <h3 className="uppercase text-[20px] font-medium tracking-[2%] mt-10">{title}</h3>

      {/* progress bar */}
      <input
        type="range"
        min={0}
        max={trackDuration}
        value={trackProgress}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="appearance-none w-full [&::webkit-slider-runnable-track]:appearance-none [&::webkit-slider-runnable-track]:bg-[#FF2A70] [&::webkit-slider-runnable-track]:h-1 [&::webkit-slider-thumb]:appearance-none [&::webkit-slider-thumb]:bg-white [&::webkit-slider-thumb]:w-6 [&::webkit-slider-thumb]:h-6 [&::webkit-slider-thumb]:rounded-full"
      />

      {/* track progress - skal nok erstattes af input="range" */}
      <figure className="relative w-full mt-10">
        <div className=" bg-[#FF2A70] h-1"></div>
        <div
          style={{ left: `${progressPercentage}%` }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white w-6 h-6 rounded-full"
        ></div>
      </figure>

      <div className="flex flex-col justify-center items-center">
        {/* track time current/full */}
        <p className="mt-10 font-medium tracking-[2%]">
          {formatTime(trackProgress)} / {formatTime(trackDuration)}
        </p>
      </div>
    </section>
  );
};

export default TrackProgress;
