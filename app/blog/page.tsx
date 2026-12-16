"use client";
import Image from "next/image";
import { useState } from "react";
import { downloadDummyPdf } from "@/lib/download-dummy-pdf";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];

  const handleDownloadArticle = (title: string, subtitle: string) => {
    const safeName = subtitle.replace(/[^a-z0-9]+/gi, "_");
    downloadDummyPdf(`${safeName}.pdf`, title, [
      `Topic: ${subtitle}`,
      `Published by: SkillKwiz Insights`,
      `Summary: SkillKwiz helps organizations benchmark technical, professional, and soft skills`,
      `with authenticated testing centers and instant verified reports.`,
      `Note: This is a sample downloadable resource PDF from the SkillKwiz Blog.`,
    ]);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-center mb-3">
              Mastering Knowledge & Growth
            </h2>
            <p className="text-center max-w-3xl mx-auto mb-6 text-gray-600">
              In a world of constant change, continuous learning is the key to
              success. Explore SkillKwiz articles and downloadable guides.
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-8">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <div
                  key={index}
                  className="flex flex-col group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-3 overflow-hidden rounded-lg">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{post.title}</h3>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadArticle(post.title, post.subtitle)
                    }
                    className="text-left text-sm text-[#00418d] font-medium hover:underline cursor-pointer"
                  >
                    {post.subtitle}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Blog Post 4 */}
            <div className="flex flex-col h-full">
              <div className="relative h-60 mb-3 overflow-hidden rounded-lg">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Tech skills"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <button
                type="button"
                onClick={() =>
                  handleDownloadArticle(
                    "Top 10 Tech Skills That Can Land You a High-Paying Job",
                    "Why Tech Skills Are Essential in 2025"
                  )
                }
                className="text-left text-sm text-[#00418d] font-medium hover:underline cursor-pointer mb-2"
              >
                Why Tech Skills Are Essential in 2025
              </button>
            </div>

            {/* Blog Post 5 */}
            <div className="flex flex-col h-full">
              <div className="relative h-60 mb-3 overflow-hidden rounded-lg">
                <Image
                  src="/images/blogpage/5.png"
                  alt="Learning motivation"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">
                How to Stay Motivated While Learning New Skills
              </h3>
              <button
                type="button"
                onClick={() =>
                  handleDownloadArticle(
                    "How to Stay Motivated While Learning New Skills",
                    "Why Motivation Is Key to Skill Development"
                  )
                }
                className="text-left text-sm text-[#00418d] font-medium hover:underline cursor-pointer mb-2"
              >
                Why Motivation Is Key to Skill Development
              </button>
            </div>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">
              Mastering Knowledge & Growth
            </h2>
            <p className="max-w-4xl mb-8 text-gray-600">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  img: "/images/blogpage/6.png",
                  alt: "Online learning",
                  title: "The Future of Online Learning",
                },
                {
                  img: "/images/blogpage/7.png",
                  alt: "Career skills",
                  title: "5 Essential Skills to Boost Your Career in 2025",
                },
                {
                  img: "/images/blogpage/8.png",
                  alt: "Gamification",
                  title: "How Gamification Enhances Learning & Engagement",
                },
                {
                  img: "/images/blogpage/1.png",
                  alt: "Career boost",
                  title: "Building Verified Skill Portfolios for Hiring",
                },
                {
                  img: "/images/blogpage/4.png",
                  alt: "Microlearning",
                  title: "The Power of Microlearning",
                },
                {
                  img: "/images/blogpage/2.png",
                  alt: "Learning revolution",
                  title: "Revolutionizing the Way We Learn",
                },
              ].map((article, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={article.img}
                      alt={article.alt}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadArticle(
                          article.title,
                          "Trends to Watch in 2025"
                        )
                      }
                      className="text-sm text-[#00418d] font-medium hover:underline mb-1 text-left"
                    >
                      Trends to Watch in 2025
                    </button>
                    <h3 className="text-lg font-bold">{article.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
