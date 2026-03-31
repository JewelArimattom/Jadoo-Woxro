import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Mike taylor",
    location: "Lahore, Pakistan",
    quote:
      '"On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no."',
    image: "/assets/images/image-14270000.png",
    active: true,
  },
  {
    id: 2,
    name: "Chris Thomas",
    location: "CEO of Red Button",
    quote:
      '"On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no."',
    image: null,
    active: false,
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1170px] px-4 lg:px-0">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-[87px]">
          {/* Left Content */}
          <div className="lg:w-[409px] lg:flex-shrink-0">
            <p className="mb-[8px] text-[18px] font-semibold uppercase leading-[27px] text-[#5e6282]">
              Testimonials
            </p>
            <h2 className="font-[family-name:var(--font-volkhov)] text-[36px] font-bold leading-tight text-[#14183e] lg:text-[50px] lg:leading-[64.5px]">
              What people say
              <br />
              about Us.
            </h2>

            {/* Pagination Dots */}
            <div className="mt-[82px] flex items-center gap-[26px]">
              <span className="w-3 h-3 rounded-full bg-[#39425d]" />
              <span className="w-3 h-3 rounded-full bg-[#e5e5e5]" />
              <span className="w-3 h-3 rounded-full bg-[#e5e5e5]" />
            </div>
          </div>

          {/* Right Content - Testimonial Cards */}
          <div className="relative mx-auto w-full max-w-[669px] lg:h-[356px]">
            {/* Back Card */}
            <div className="absolute left-[87px] top-[124px] z-0 hidden h-[232px] w-[502px] rounded-[10px] border-2 border-[#f7f7f7] bg-white px-[34px] pt-4 shadow-[0_100px_80px_rgba(0,0,0,0.02),0_64.815px_46.852px_rgba(0,0,0,0.02),0_38.519px_25.481px_rgba(0,0,0,0.01),0_20px_13px_rgba(0,0,0,0.01),0_8.148px_6.519px_rgba(0,0,0,0.01),0_1.852px_3.148px_rgba(0,0,0,0)] lg:block">
              <p className="font-[family-name:var(--font-open-sans)] text-[16px] leading-[32px] text-[#4e4e73]">
                {testimonials[1].quote}
              </p>
              <h4 className="mt-[44px] text-[18px] font-semibold leading-[27px] text-[#5e6282]">
                {testimonials[1].name}
              </h4>
              <p className="mt-[6px] text-[14px] font-normal leading-[21px] text-[#5e6282]">
                {testimonials[1].location}
              </p>
            </div>

            {/* Front Card */}
            <div className="relative z-10 h-[279px]">
              <div className="absolute left-0 top-0 z-20 h-[68px] w-[68px] overflow-hidden rounded-full">
                <Image
                  src={testimonials[0].image || ""}
                  alt={testimonials[0].name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute left-[37px] top-[34px] h-[245px] w-[calc(100%-37px)] max-w-[504px] rounded-[10px] bg-white px-[34px] pt-[28px] shadow-[0_100px_80px_rgba(0,0,0,0.02),0_64.815px_46.852px_rgba(0,0,0,0.02),0_38.519px_25.481px_rgba(0,0,0,0.01),0_20px_13px_rgba(0,0,0,0.01),0_8.148px_6.519px_rgba(0,0,0,0.01),0_1.852px_3.148px_rgba(0,0,0,0)]">
                <p className="text-[16px] font-normal leading-[32px] text-[#5e6282]">
                  {testimonials[0].quote}
                </p>
                <h4 className="mt-[34px] text-[18px] font-semibold leading-[27px] text-[#5e6282]">
                  {testimonials[0].name}
                </h4>
                <p className="mt-[5px] text-[14px] font-normal leading-[21px] text-[#5e6282]">
                  {testimonials[0].location}
                </p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute right-0 top-[141px] hidden h-[72px] flex-col justify-between lg:flex">
              <button
                aria-label="Previous testimonial"
                className="text-[#bcb7c2] hover:text-[#3e2e4d] transition-colors"
              >
                <svg
                  width="14"
                  height="7"
                  viewBox="0 0 14 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 6L7 1L13 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                aria-label="Next testimonial"
                className="text-[#3e2e4d] hover:text-[#6246e5] transition-colors"
              >
                <svg
                  width="14"
                  height="7"
                  viewBox="0 0 14 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1L7 6L13 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
