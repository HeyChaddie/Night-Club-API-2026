"use client";

const SliderSquareBtns = ({ activeFeaturedEvent, setActiveFeaturedEvent, relatedIndex }) => {
  return (
    <div
      onClick={() => setActiveFeaturedEvent(relatedIndex)}
      className={`w-5 h-5 cursor-pointer ${activeFeaturedEvent == relatedIndex ? "bg-accent" : "bg-white"}`}
    ></div>
  );
};

export default SliderSquareBtns;
