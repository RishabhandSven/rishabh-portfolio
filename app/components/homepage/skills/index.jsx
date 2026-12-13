// @flow strict

import { skillCategories, skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { FaCode, FaDatabase, FaNodeJs } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

function SkillFallbackIcon({ skill }) {
  const key = skill.toLowerCase();
  if (key === "spring boot") {
    return <SiSpringboot className="h-8 w-8 sm:h-10 sm:w-10 text-[#6db33f]" />;
  }
  if (key === "node.js" || key === "node js") {
    return <FaNodeJs className="h-8 w-8 sm:h-10 sm:w-10 text-[#539e43]" />;
  }
  if (key === "sql") {
    return <FaDatabase className="h-8 w-8 sm:h-10 sm:w-10 text-[#38bdf8]" />;
  }
  return <FaCode className="h-8 w-8 sm:h-10 sm:w-10 text-[#16f2b3]" />;
}

function Skills() {
  return (
    <div id="skills" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl  opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent  w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Skills
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="w-full my-12">
        <Marquee
          gradient={false}
          speed={80}
          pauseOnHover={true}
          pauseOnClick={true}
          delay={0}
          play={true}
          direction="left"
        >
          {skillsData.map((skill, id) => {
            const imgSrc = skillsImage(skill)?.src;
            return (
              <div
                className="w-36 min-w-fit h-fit flex flex-col items-center justify-center transition-all duration-500 m-3 sm:m-5 rounded-lg group relative hover:scale-[1.15] cursor-pointer"
                key={id}
              >
                <div className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none shadow-gray-50 group-hover:border-violet-500 transition-all duration-500">
                  <div className="flex -translate-y-[1px] justify-center">
                    <div className="w-3/4">
                      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-3 p-6">
                    <div className="h-8 sm:h-10 flex items-center justify-center">
                      {imgSrc ? (
                        <Image
                          src={imgSrc}
                          alt={skill}
                          width={40}
                          height={40}
                          className="!h-full !w-auto rounded-lg"
                          style={{ width: 'auto', height: 'auto' }}
                        />
                      ) : (
                        <SkillFallbackIcon skill={skill} />
                      )}
                    </div>
                    <p className="text-white text-sm sm:text-lg whitespace-nowrap">
                      {skill}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Marquee>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-lg border border-[#1f223c] bg-[#11152c] p-5 hover:border-violet-500 transition-colors duration-300"
          >
            <h3 className="text-[#16f2b3] text-base font-semibold uppercase tracking-wide mb-3">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="text-xs sm:text-sm text-[#d3d8e8] bg-[#1a1443] border border-[#25213b] px-2.5 py-1 rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
