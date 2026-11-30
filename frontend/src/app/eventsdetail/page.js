import Test from "../components/test";
import Header from "../components/Header";
import Headerevent from "../components/eventscomps/Headerevent";
import { Footer } from "../components/Footer";
import Eventlistingdetail from "../components/eventscomps/Eventslistingdetail";
import { Suspense } from "react";

export default function eventsdetail({ searchParams }) {
  return (
    <>
      <Header />
      <Headerevent />
      <Suspense fallback={<h3>Looking for event...</h3>}>
        <FetchDetailData searchParams={searchParams} />
      </Suspense>
      <Footer />
    </>
  );
}

async function FetchDetailData({ searchParams }) {
  const { id } = await searchParams;
  const response = await fetch(`https://night-club-api-2026-dqsb.onrender.com/events/${id}`, {
    method: "GET",
  });

  const detailevent = await response.json();

  console.log("API RESPONSE:", detailevent);

  return <Eventlistingdetail detailevent={detailevent} />;
}
