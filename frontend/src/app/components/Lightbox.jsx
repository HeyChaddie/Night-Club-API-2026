"use client";

import { useState } from "react";

const Lightbox = ({ src, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="cursor-zoom-in" onClick={() => setOpen(true)}>
        {children}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 cursor-zoom-out"
          onClick={() => setOpen(false)}
        >
          <img src={src} alt="Gallery picture" className="max-w-[90vw] max-h-[90vh] object-contain" />
        </div>
      )}
    </>
  );
};

export default Lightbox;
