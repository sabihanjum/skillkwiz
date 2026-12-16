import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden py-12 md:py-16">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#001533]/50 z-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm sm:text-base mb-6 text-blue-50">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            unoptimized
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR VISION
            </h3>
            <p className="text-sm text-[#272727] group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR MISSION
            </h3>
            <p className="text-sm text-[#272727] group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
              To deliver secure, proctored, and accurate skill evaluations that
              eliminate lengthy technical interviews and accelerate quality
              hiring.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              width={120}
              height={120}
              unoptimized
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-[#272727] group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
              SkillKwiz creates lasting stakeholder value by connecting verified
              talent with organizations through transparent, trusted benchmarks.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them accurately
                across technical, professional, and soft skills in secure
                testing centers.
              </p>
              <p className="text-sm text-[#272727] italic mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value through authenticated, reliable skill
                verification.&rdquo;
              </p>
              <p className="text-sm font-semibold text-[#00418d]">
                - Venugopal B A
                <br />
                <span className="font-normal text-gray-600">CEO, SkillKwiz</span>
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center gap-3 sm:gap-4 py-4">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                height={260}
                width={100}
                className="rounded-lg h-48 sm:h-60 w-auto object-contain animate-float-delay-2"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team unity"
                height={280}
                width={100}
                className="rounded-lg h-56 sm:h-68 w-auto object-contain animate-float-delay-1"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team partnership"
                height={260}
                width={100}
                className="rounded-lg h-48 sm:h-60 w-auto object-contain animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3 max-w-xs mx-auto">
              <div className="relative rounded-lg overflow-hidden shadow-md">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A - CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl border-t border-white/20">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-8 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <AboutVideoPlayer />
        </div>
      </section>
    </>
  );
}
