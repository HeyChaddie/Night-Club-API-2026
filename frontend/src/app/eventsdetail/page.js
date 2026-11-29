import Test from "../components/test";
import Header from "../components/Header";
import Headerevent from "../components/eventscomps/Headerevent";
import { Footer } from "../components/Footer";
import Eventlistingdetail from "../components/eventscomps/Eventslistingdetail";

export default function eventsdetail() {
  return (
    <>
      <Header />
      <Headerevent />
      <Test />
      <Eventlistingdetail />
      <Footer />
    </>
  );
}
