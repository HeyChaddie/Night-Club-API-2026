"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInit = () => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      AOS.init({
        duration: 800,
        once: false,
        mirror: true,
      });
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return null;
};

export default AOSInit;
