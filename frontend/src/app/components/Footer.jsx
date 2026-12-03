"use client";

import { FaFacebookF } from "react-icons/fa";
import { FaSnapchatGhost } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative text-center pt-20 pb-5 bg-[url('/assets/bg/footerbg.jpg')] bg-cover bg-center bg-no-repeat justify-center items-center">
      <div className="absolute inset-0 bg-black/90"></div>
      <div className="relative z-10 md:hidden">
        <Link href="/">
          <Image src="/assets/icon/Logo_main.svg" alt="Logo" height={50} width={50} className="mx-auto w-57 h-auto mb-4 p-2" />
        </Link>
        <h2 className="text-2xl font-medium tracking-[2%] mb-2 text-accent m-12">LOCATION</h2>
        <p className="text-lg font-medium tracking-[2%]">Kompagnistræde 278</p>
        <p className="text-lg font-medium tracking-[2%]">1265 København H</p>
        <h2 className="text-2xl font-medium mb-2 mt-4 text-accent m-12">OPENING HOURS</h2>
        <p className="text-lg font-medium tracking-[2%]">WED-THU 10:30 TO 3 AM</p>
        <p className="text-lg font-medium tracking-[2%]">SAT-SUN 11 PM - 5 AM</p>
        <h2 className="text-lg font-medium tracking-[2%] mb-2 mt-4 m-12">Stay Connected With Us</h2>
        <div className="flex justify-center space-x-4 mb-4">
          <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
            <FaFacebookF />
          </div>
          <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
            <FaSnapchatGhost />
          </div>
          <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
            <FaInstagram />
          </div>
        </div>
        <p className="text-[#8D8D8D] font-medium tracking-[2%] mt-12">Night Club</p>
        <p className="text-[#8D8D8D] font-medium tracking-[2%]">All Rights Reserved</p>
        <p className="text-[#8D8D8D] font-medium tracking-[2%] mt-12"> Copyright &copy; NightClub</p>
      </div>

      {/* Desktop */}
      <div className="hidden md:grid grid-cols-3 gap-8 mx-auto max-w-5xl items-start text-left px-5">
        <div className="relative z-10 hidden md:block min-w-0">
          <Link href="/">
            <Image src="/assets/icon/Logo_main.svg" alt="Logo" height={5} width={5} className="mb-4 w-57 h-auto" />
          </Link>
          <h2 className="text-2xl font-medium tracking-[2%] text-accent">LOCATION</h2>
          <p className="text-lg font-medium tracking-[2%]">Kompagnistræde 278</p>
          <p className="text-lg font-medium tracking-[2%]">1265 København H</p>
          <h2 className="text-2xl font-medium tracking-[2%] mb-2 mt-4 text-accent">OPENING HOURS</h2>
          <p className="text-lg font-medium tracking-[2%]">WED-THU 10:30 TO 3 AM</p>
          <p className="text-lg font-medium tracking-[2%]">SAT-SUN 11 PM - 5 AM</p>
        </div>

        <div className="hidden md:block min-w-0">
          <div className="relative z-10">
            <h2 className="text-2xl font-medium tracking-[2%] mb-2 text-accent">NEWS</h2>
            <div className="flex justify-center space-x-4 mb-4">
              <img src="/assets/content-img/recent_post1.jpg" alt="Recent Post 1" className="h-16 w-16 object-cover" />
              <div className="flex flex-col justify-center mx-auto">
                <p className="text-lg tracking-[2%]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p className="text-[16px] font-medium tracking-[2%] text-accent">April 17, 2026</p>
              </div>
            </div>
            <div className="flex justify-center space-x-4 mb-4">
              <img src="/assets/content-img/recent_post2.jpg" alt="Recent Post 2" className="h-16 w-16 object-cover" />
              <div className="flex flex-col justify-center mx-auto">
                <p className="text-lg tracking-[2%]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p className="text-[16px] font-medium tracking-[2%] text-accent">April 17, 2026</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden md:block min-w-0">
          <div className="relative z-10">
            <h2 className="text-2xl font-medium tracking-[2%] mb-2 text-accent">RECENT POSTS</h2>
            <div className="flex justify-center space-x-4 mb-4">
              <div className="flex flex-col justify-center mx-auto">
                <p className="text-lg tracking-[2%]">It is a long established fact that a reader will be distracted by the readable... </p>
                <p className="text-[16px] font-medium tracking-[2%] text-accent">5 hours ago</p>
              </div>
            </div>
            <div className="flex justify-center space-x-4 mb-4">
              <div className="flex flex-col justify-center mx-auto">
                <p className="text-lg tracking-[2%]">It is a long established fact that a reader will be distracted by the readable... </p>
                <p className="text-[16px] font-medium tracking-[2%] text-accent">5 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 hidden md:grid grid-cols-3 gap-8 mx-auto max-w-5xl items-end pt-15 pb-5">
        <div className="hidden md:block">
          <p className="text-[#8D8D8D] text-lg font-medium tracking-[2%] text-left">Night Club - All Rights Reserved</p>
        </div>
        <div className="hidden md:block">
          <h2 className="text-lg font-medium tracking-[2%] text-center mb-4">Stay Connected With Us</h2>
          <div className="flex justify-center space-x-4">
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaSnapchatGhost />
            </div>
            <div className="border-2 border-white p-2 hover:text-accent hover:border-accent transition-colors duration-300 cursor-pointer">
              <FaInstagram />
            </div>
          </div>
        </div>
        <p className="text-[#8D8D8D] text-lg font-medium tracking-[2%] text-right"> Copyright &copy; NightClub</p>
      </div>
    </footer>
  );
}
