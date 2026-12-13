"use client";
// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import { useState } from "react";

function AboutSection() {
  const [isColor, setIsColor] = useState(false);

  const toggleColor = () => setIsColor((prev) => !prev);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleColor();
    }
  };

  return (
    <div id="about" className="my-12 lg:my-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
            Who I am?
          </p>
          <p className="text-gray-200 text-sm lg:text-lg">
            {personalData.description}
          </p>
        </div>
        <div className="flex flex-col items-center justify-center order-1 lg:order-2">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isColor}
            aria-label="Toggle profile photo between black-and-white and full color"
            onClick={toggleColor}
            onKeyDown={handleKeyDown}
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-lg cursor-pointer"
          >
            <Image
              src={personalData.profile}
              width={280}
              height={280}
              alt="Rishabh Roy"
              className={`rounded-lg object-cover object-top transition-all duration-500 cursor-pointer ${
                isColor ? "grayscale-0" : "grayscale"
              }`}
            />
          </div>
          <span className="mt-2 text-xs text-gray-400 select-none">
            Click to toggle color
          </span>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
