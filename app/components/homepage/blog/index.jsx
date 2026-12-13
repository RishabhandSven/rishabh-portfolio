// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { FaMedium } from 'react-icons/fa6';
import BlogCard from './blog-card';

function Blog({ blogs }) {
  const hasBlogs = Array.isArray(blogs) && blogs.length > 0;

  return (
    <div id='blogs' className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Blogs &amp; Articles
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {hasBlogs ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
          {blogs.slice(0, 6).map((blog, i) => (
            blog?.cover_image && <BlogCard blog={blog} key={i} />
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto rounded-lg border border-[#1f223c] bg-[#11152c] p-6 sm:p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1443] text-[#16f2b3]">
            <FaMedium size={26} />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
            Technical Writing on Medium
          </h3>
          <p className="text-sm sm:text-base text-[#d3d8e8] mb-6">
            I write about Java, Spring Boot, REST APIs, System Design, Computer Networking, and AI-assisted software engineering on Medium.
          </p>
          <Link
            className="inline-flex items-center gap-2 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
            role="button"
            target="_blank"
            rel="noopener noreferrer"
            href={personalData.medium}
          >
            <span>Read on Medium</span>
            <FaArrowRight size={14} />
          </Link>
        </div>
      )}

      {hasBlogs && (
        <div className="flex justify-center mt-5 lg:mt-12">
          <Link
            className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
            role="button"
            target="_blank"
            rel="noopener noreferrer"
            href={personalData.medium}
          >
            <span>View More on Medium</span>
            <FaArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
};

export default Blog;
