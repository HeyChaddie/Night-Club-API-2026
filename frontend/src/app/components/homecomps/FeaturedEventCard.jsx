import Image from "next/image";
import Link from "next/link";

const FeaturedEventCard = ({ event }) => {
  const eventDate = new Date(event.date);
  const formatDate = eventDate.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  const formatTime = eventDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="relative group w-full h-full md:max-w-150">
      <Image
        src={`https://night-club-api-2026-dqsb.onrender.com${event.asset.url}`}
        alt="Image"
        width={100}
        height={100}
        className="w-full object-cover"
      />

      {/* div til hover */}
      <div className="absolute inset-0 overflow-hidden w-full group-hover:bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col border-solid border-t border-b border-[#FF2A70]">
        <div className="absolute bg-[#FF2A70] p-10 rotate-45 -top-10 left-5 -translate-15 group-hover:translate-y-0 transition-transform duration-400 ease-in-out"></div>

        <button className="flex justify-center items-center translate-y-10 group-hover:translate-y-15 transition-transform duration-400 ease-in-out">
          <Link href="/bookingpage" className="bg-[#FF2A70] font-medium w-fit px-4 py-1.5">
            Book Now
          </Link>
        </button>

        <div className="bg-black/80 mt-auto px-6 py-5 translate-y-10 group-hover:translate-y-0 transition-transform duration-400 ease-in-out">
          <h3 className="uppercase font-medium">{event.title}</h3>
          <p>{event.excerpt}</p>
        </div>

        <div className="absolute bg-[#FF2A70] p-10 rotate-45 -bottom-10 right-5 translate-15 group-hover:translate-y-0 transition-transform duration-400 ease-in-out"></div>
      </div>

      <div className="w-full bg-[#FF2A70] font-medium px-6 py-1.5">
        {/* For at løse problemet med, at data skal være forskellig fra mobil til desktop, har jeg benyttet (display) block/hidden. Jeg endte med at lave to forskellige grupper, den øverste til mobile og den nederste til desktop, da dette (selvom noget kode gentages) var mest simpelt. */}
        {/* På mobil vil mobil-markuppen vises (block), og desktop-markuppen skjules (hidden), og omvendt på desktop. */}

        {/* mobil */}
        <div className="flex justify-between items-center w-full md:hidden">
          <p>{event.title}</p>
          <p>{formatTime}</p>
          <p>{event.location}</p>
        </div>

        {/* desktop */}
        <div className="hidden md:flex justify-between w-full">
          <p>{event.title}</p>
          <p>
            {formatDate} <span>・</span> {formatTime}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedEventCard;
