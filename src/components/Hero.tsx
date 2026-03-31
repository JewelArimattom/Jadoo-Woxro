import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Wavy curved background - positioned on the right side, full height */}
      <div className="absolute top-0 right-0 w-[766px] h-[873px] hidden lg:block" style={{ zIndex: 0 }}>
        <Image
          src="/assets/images/hero-decore-bg.png"
          alt=""
          width={766}
          height={873}
          className="object-cover"
          priority
        />
      </div>
      
      {/* Purple blur decoration */}
      <div className="absolute -left-40 top-30 w-[479px] h-[497px] bg-[#d5aee4] opacity-30 blur-[150px]" style={{ zIndex: 0 }} />

      {/* Content Container */}
      <div className="max-w-[1170px] mx-auto px-4 lg:px-0 pt-32 lg:pt-48 pb-20 relative" style={{ zIndex: 1 }}>
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Content */}
          <div className="lg:flex-[1.2] text-center lg:text-left">
            {/* Tagline */}
            <p className="text-[#df6951] text-lg lg:text-xl font-bold uppercase tracking-[0.15em] mb-6">
              Best Destinations around the world
            </p>

            {/* Heading */}
            <h1 className="font-[family-name:var(--font-volkhov)] text-[#181e4b] text-4xl sm:text-5xl lg:text-[84px] font-bold leading-tight lg:leading-[89px] tracking-tight mb-6 relative whitespace-nowrap">
              <span className="block">Travel,{" "}
              <span className="relative inline-block">
                enjoy
                {/* Red underline decoration */}
                <Image
                  src="/assets/images/decore-line.png"
                  alt=""
                  width={1100}
                  height={5}
                  className="absolute bottom-4 -right-14 w-[340%] h-[5px] scale-180"
                />
              </span>
              </span>
              <span className="block">and live a new</span>
              <span className="block">and full life</span>
            </h1>

            {/* Description */}
            <p className="text-[#5e6282] text-base lg:text-lg leading-relaxed lg:leading-[30px] max-w-[477px] mx-auto lg:mx-0 mb-8">
              Built Wicket longer admire do barton vanity itself do in it.
              Preferred to sportsmen it engrossed listening. Park gate sell
              they west hard for the.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <Link
                href="#destinations"
                className="bg-[#f1a501] text-white text-lg font-medium px-8 py-4 rounded-[10px] shadow-[0_20px_35px_rgba(241,165,1,0.15)] hover:bg-[#d99400] transition-colors"
              >
                Find out more
              </Link>

              <button className="flex items-center gap-4 group">
                <span className="w-[52px] h-[52px] rounded-full bg-[#df6951] flex items-center justify-center shadow-[0_15px_30px_rgba(223,105,81,0.3)] group-hover:scale-110 transition-transform">
                  <svg
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11 7L2 13V1L11 7Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <span className="text-[#686d77] text-[17px] font-medium">Play Demo</span>
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="lg:flex-[1.5] relative mt-6 lg:-mt-1 w-full min-w-0 lg:translate-x-0">
            {/* Left plane - center-left area */}
            <div className="absolute top-[9%] left-[-5%] hidden lg:block" style={{ zIndex: 30 }}>
              <Image
                src="/assets/images/plane.png"
                alt=""
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
            
            {/* Right plane - near traveller's backpack */}
            <div className="absolute top-[13%] right-[-2%] hidden lg:block" style={{ zIndex: 30 }}>
              <Image
                src="/assets/images/plane.png"
                alt=""
                width={130}
                height={130}
                className="object-contain"
              />
            </div>

            {/* Main traveller image */}
            <div className="relative w-full max-w-[1300px] lg:max-w-[1400px] mx-auto lg:scale-125 lg:-translate-x-18 lg:translate-y-12 origin-center" style={{ zIndex: 10 }}>
              <Image
                src="/assets/images/traveller-1-10823000.png"
                alt="Traveler enjoying adventure"
                width={1300}
                height={1300}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
