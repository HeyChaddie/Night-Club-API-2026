import Header from "../components/Header";
import Headerevent from "../components/eventscomps/Headerevent";
import { Footer } from "../components/Footer";
import Eventslisting from "../components/eventscomps/Eventslisting";

export default function eventspage() {
  return (
    <>
      <Header />
      <Headerevent />
      <Eventslisting />
      <Footer />
    </>
  );
}
