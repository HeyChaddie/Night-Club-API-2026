import Link from "next/link";
import { Suspense } from "react";

// Pagination lavet er ved hjælp af AI step by step,
// for at få en bedre forståelse, ved bruget af
// searchParams og bruget af de skiftende sider med Link.
//
// Hentning af data fra API er ikke ved brug af AI,
// men genbruft kode fra andre projekter.

const Eventslisting = async ({ searchParams }) => {
  const params = await searchParams;
  const page = Number(params?.page) || 1;

  return (
    <>
      <section className="bg-black pt-20 pb-20 flex justify-center">
        <div className="flex flex-col lg:*:even:flex-row-reverse">
          <Suspense fallback={<p className="text-white">Loading...</p>}>
            <Eventlistingdata page={page} />
          </Suspense>
        </div>
      </section>
    </>
  );
};

export default Eventslisting;

const Eventlistingdata = async ({ page }) => {
  const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/events", {
    method: "GET",
  });

  const data = await response.json();
  const postsPerPage = 3;
  const totalPages = Math.ceil(data.length / postsPerPage);

  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;

  const visiblePosts = data.slice(startIndex, endIndex);

  console.log("API RESPONSE:", data);

  return (
    <>
      {visiblePosts.map((eventlist) => (
        <div key={eventlist.id} className="flex flex-col pb-30 lg:pb-0 lg:flex-row max-w-[1400]">
          <div
            className="w-full lg:w-1/2 aspect-video bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("https://night-club-api-2026-dqsb.onrender.com${eventlist.asset.url}")`,
            }}
          />
          <div className="w-full lg:w-2/5">
            <div className="flex flex-col p-4 lg:p-8 gap-2">
              <h2 className="text-white text-[30px] lg:text-[26px] font-semibold">{eventlist.title}</h2>
              <h3 className="text-white text-[24px] lg:text-[18px] font-semibold">
                {/* Her har jeg brugt AI til at finde ud af hvordan jeg omskriver den rå data til forkortede datoer og tid */}
                {new Date(eventlist.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                })}
                {" - "}
                {new Date(eventlist.date).toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                {" | "}
                <span className="text-[#FF2A70]">{eventlist.location}</span>
              </h3>
              <p className="text-white text-[18px] lg:text-[16px]  mb-4">{eventlist.description}</p>
            </div>
            <div className="flex justify-center lg:justify-end p-4">
              <Link href={`/eventsdetail?id=${eventlist.id}`}>
                <h3 className="w-45 lg:w-40 lg:p-3 p-5 flex justify-center text-white text-[20px] lg:text-[16px] font-bold border-t-4 lg:border-t-2 border-b-4 lg:border-b-2 border-white">
                  READ MORE
                </h3>
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="flex justify-center text-[20px] gap-4 lg:mt-20 lg:flex-row!">
        {Array.from({ length: totalPages }).map((_, index) => (
          <Link key={index} href={`?page=${index + 1}`} className="text-white">
            {index + 1}
          </Link>
        ))}
      </div>
    </>
  );
};
