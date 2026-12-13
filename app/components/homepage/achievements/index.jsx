// @flow strict
import { achievementsData } from "@/utils/data/achievements";
import { FaAward, FaBookOpen, FaCertificate, FaMedal } from "react-icons/fa";

function CategoryIcon({ category }) {
  switch (category) {
    case "Certifications":
      return <FaCertificate className="text-[#16f2b3]" size={22} />;
    case "Publication":
      return <FaBookOpen className="text-pink-500" size={22} />;
    case "Awards":
    case "Awards & Honors":
      return <FaAward className="text-violet-400" size={22} />;
    default:
      return <FaMedal className="text-amber-300" size={22} />;
  }
}

function Achievements() {
  return (
    <div id="achievements" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-lg sm:text-xl rounded-md text-center">
            Certifications, Achievements &amp; Publications
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
        {achievementsData.map((section) => (
          <div
            key={section.id}
            className="rounded-lg border border-[#1f223c] bg-[#11152c] p-6 hover:border-violet-500 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1a1443]">
                <CategoryIcon category={section.category} />
              </div>
              <h3 className="text-lg font-semibold text-white uppercase tracking-wide">
                {section.category}
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#d3d8e8]">
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16f2b3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
