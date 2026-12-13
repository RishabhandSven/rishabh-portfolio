"use client";
// @flow strict

import { personalData } from "@/utils/data/personal-data";
import { motion } from "framer-motion";
import Image from "next/image";

function AboutSection() {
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
        <div className="flex justify-center order-1 lg:order-2">
          <motion.div
            whileHover={{ scale: 1.04, y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-[320px] h-[360px] rounded-xl overflow-hidden border border-[#16f2b3]/30 hover:border-[#16f2b3] shadow-lg hover:shadow-[0_0_25px_rgba(22,242,179,0.25)] transition-shadow duration-300"
          >
            <Image
              src={personalData.profile}
              width={340}
              height={380}
              alt="Rishabh Roy"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
