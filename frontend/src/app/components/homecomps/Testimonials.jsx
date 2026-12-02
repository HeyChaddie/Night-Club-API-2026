import Ejere from "./Ejere";

// AI: AI foreslog at oprette dette separate komponent, der håndterer API'et og returnerer Ejere-komponenten

async function GetTestimonials() {
  const getTestimonials = async () => {
    const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/testimonials");

    const testimonialData = await response.json();
    console.log("testimonials", testimonialData);

    return testimonialData;
  };
  const testimonials = await getTestimonials();
  return <Ejere testimonialData={testimonials} />;
}

export default GetTestimonials;
