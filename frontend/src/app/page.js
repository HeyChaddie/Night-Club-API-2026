import FeaturedEvents from "./components/homecomps/FeaturedEvents";
import Test from "./components/test";
import Maingallery from "./components/homecomps/Maingallery";
import LatestVideo from "./components/homecomps/Latestvideo";
import Ejere from "./components/homecomps/Ejere";
import Sectionone from "./components/homecomps/Sectionone";
import Topheader from "./components/Topheader";
import Header from "./components/Header";
import { Footer } from "./components/Footer";
import Newsletter from "./components/homecomps/Newsletter";

export default function Home() {
  return (
    <>
      <Topheader />
      <Header />
      <Test />
      <Sectionone />
      <FeaturedEvents />
      <Maingallery />
      <LatestVideo />
      <Ejere />
      <Newsletter />
      <Footer />
    </>
  );
}
