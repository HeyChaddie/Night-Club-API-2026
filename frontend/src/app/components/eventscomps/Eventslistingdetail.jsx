import Link from "next/link";
import Eventscomments from "./Eventscomments";

const Eventlistingdetail = ({ detailevent }) => {
  return (
    <section className="bg-black flex flex-col justify-center items-center">
      <div className="max-w-[1400]">
        <div className="p-4">
          <Link href="/eventspage">
            <h3 className="text-white text-[18px] lg:text-[18px] font-semibold">
              BACK TO <span className="text-[#FF2A70]">EVENTS</span>
            </h3>
          </Link>
        </div>
        <div className="p-4 flex flex-col lg:flex-row gap-4">
          <div
            className="w-full aspect-video bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("https://night-club-api-2026-dqsb.onrender.com${detailevent.heroAsset?.url}")`,
            }}
          />
          <div className="flex flex-col gap-4">
            <h2 className="text-white text-[26px] lg:text-[30px] font-semibold">{detailevent.title}</h2>
            <p className="text-white text-[16px] font-medium">{detailevent.excerpt}</p>
            <p className="text-white text-[18px] lg:text-[20px] font-semibold">
              {/* Her har jeg brugt AI til at finde ud af hvordan jeg omskriver den rå data til forkortede datoer og tid */}
              {new Date(detailevent.date).toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
              })}
              {" - "}
              {new Date(detailevent.date).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              })}
              {" | "}
              <span className="text-[#FF2A70]">{detailevent.location}</span>
            </p>
            <p className="text-white text-[18px] lg:text-[20px] font-semibold">
              Doors open at{" "}
              <span className="text-[#FF2A70]">
                {new Date(detailevent.doorsOpen).toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </p>
            <div>
              <h3 className="text-white font-semibold text-[18px]">Program</h3>
              {detailevent.schedule.map((programList, index) => (
                <p key={index} className="text-white text-[16px] font-medium mt-2">
                  <span className="text-[#FF2A70]">{programList.time}</span>
                  {" - "}
                  {programList.label}
                </p>
              ))}
            </div>
            <div>
              <h3 className="text-white font-semibold text-[18px]">Lineup:</h3>
              {detailevent.lineup.map((lineupList, index) => (
                <p key={index} className="text-white text-[16px] font-medium mt-2">
                  <span className="text-[#FF2A70]">{lineupList}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-4">
          <p className="text-white text-[16px] font-medium">{detailevent.content}</p>
          <p className="text-white text-[16px] font-medium">
            <span className="text-[#FF2A70]">Genre:</span> {detailevent.category}
          </p>
          <p className="text-white text-[16px] font-medium">
            {" "}
            <span className="text-[#FF2A70]">Price:</span> {detailevent.price}
          </p>
          <p className="text-white text-[16px] font-medium">
            {" "}
            <span className="text-[#FF2A70]">For the age of:</span> {detailevent.ageLimit}
          </p>
        </div>

        <Link href="/bookingpage">
          <h3 className="w-45 lg:w-40 lg:p-3 m-4 p-5 flex justify-center text-[#FF2A70] text-[20px] lg:text-[16px] font-bold border-t-4 lg:border-t-2 border-b-4 lg:border-b-2 border-white">
            BOOK NOW
          </h3>
        </Link>
      </div>
      <Eventscomments eventId={detailevent.id} />
    </section>
  );
};

export default Eventlistingdetail;
