// @flow strict
import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FaMedium } from "react-icons/fa6";
import BlogCard from "../components/homepage/blog/blog-card";

async function getBlogs() {
  if (!personalData.devUsername) {
    return [];
  }
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${personalData.devUsername}`);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function page() {
  const blogs = await getBlogs();

  return (
    <div className="py-8">
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-2xl rounded-md">
            Blogs &amp; Articles
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {blogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
          {blogs.map((blog, i) => (
            blog?.cover_image && <BlogCard blog={blog} key={i} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto rounded-lg border border-[#1f223c] bg-[#11152c] p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1443] text-[#16f2b3]">
            <FaMedium size={26} />
          </div>
          <p className="text-base text-[#d3d8e8] mb-6">
            Explore my technical articles on Medium.
          </p>
          <Link
            href={personalData.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
          >
            <span>Visit Medium Profile</span>
            <FaArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}

export default page;
