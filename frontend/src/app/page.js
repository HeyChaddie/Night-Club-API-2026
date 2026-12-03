import NightClubTrack from "./components/homecomps/NightClubTrack";
import FeaturedEventsList from "./components/homecomps/FeaturedEventsList";
import Maingallery from "./components/homecomps/Maingallery";
import LatestVideo from "./components/homecomps/Latestvideo";
import Sectionone from "./components/homecomps/Sectionone";
import Topheader from "./components/Topheader";
import Header from "./components/Header";
import { Footer } from "./components/Footer";
import Newsletter from "./components/homecomps/Newsletter";
import { Suspense } from "react";
import Testimonials from "./components/homecomps/Testimonials";

export default function Home() {
  return (
    <>
      <Topheader />
      <Header />
      <Sectionone />
      <Suspense fallback={<p className="my-2 font-medium">Loading featured events...</p>}>
        <FeaturedEventsList />
      </Suspense>
      <Maingallery />
      <NightClubTrack />
      <LatestVideo />
      <Suspense fallback={<p className="my-2 font-medium">Loading testimonials...</p>}>
        <Testimonials />
      </Suspense>
      <Newsletter />
      <Footer />
    </>
  );
}
