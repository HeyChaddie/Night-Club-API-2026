import Header from "../components/Header";
import Headerevent from "../components/eventscomps/Headerevent";
import { Footer } from "../components/Footer";
import Eventslisting from "../components/eventscomps/Eventslisting";
import { Suspense } from "react";

export default function eventspage({ searchParams }) {
  return (
    <>
      <Header />
      <Headerevent />
      <Suspense fallback={<p>Loading...</p>}>
        <Eventslisting searchParams={searchParams} />
      </Suspense>
      <Footer />
    </>
  );
}
