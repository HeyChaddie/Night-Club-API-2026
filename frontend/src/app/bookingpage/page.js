import Header from "../components/Header";
import Booktableheader from "../components/bookingcomps/Booktableheader";
import Booktable from "../components/bookingcomps/Booktable";
import { Footer } from "../components/Footer";

export default function bookingpage() {
  return (
    <>
      <Header />
      <Booktableheader />
      <Booktable />
      <Footer />
    </>
  );
}
