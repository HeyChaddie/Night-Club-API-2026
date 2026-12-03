"use client";

import { useState } from "react";
import { Menuoverlay } from "./Menuoverlay";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header id="home" className="relative overflow-hidden flex items-center justify-between bg-black p-4 border-t-3 border-b-3 border-accent">
        <Link href="/">
          <Image src="/assets/icon/Logo_main.svg" alt="Logo" height={50} width={50} className="ml-5 h-10 w-auto" />
        </Link>
        <div className="absolute rotate-45 -top-5 -left-5 h-10 w-10 bg-accent"></div>
        <div className="absolute rotate-45 -bottom-5 -right-5 h-10 w-10 bg-accent"></div>
        <nav aria-label="Hovedmenu" className="hidden items-center gap-8 md:flex pr-10">
          <a className="font-medium text-lg tracking-[2%] no-underline hover:underline decoration-accent hover:text-accent" href="/">
            HOME
          </a>
          <a className="font-medium text-lg tracking-[2%] no-underline hover:underline decoration-accent hover:text-accent" href="/eventspage">
            EVENTS
          </a>
          <a className="font-medium text-lg tracking-[2%] no-underline hover:underline decoration-accent hover:text-accent" href="/bookingpage">
            BOOK TABLE
          </a>
          <a className="font-medium text-lg tracking-[2%] no-underline hover:underline decoration-accent hover:text-accent" href="/contactpage">
            CONTACT US
          </a>
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded md:hidden cursor-pointer"
          aria-label={menuOpen ? "Luk menu" : "Åbn menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
        </button>
      </header>

      <Menuoverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default Header;
