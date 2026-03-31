import Image from "next/image";

const steps = [
  {
    id: 1,
    title: "Choose Destination",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    icon: "selection",
    bgColor: "bg-[#f0bb1f]",
  },
  {
    id: 2,
    title: "Make Payment",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    icon: "payment",
    bgColor: "bg-[#f15a2b]",
  },
  {
    id: 3,
    title: "Reach Airport on Selected Date",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    icon: "taxi",
    bgColor: "bg-[#006380]",
  },
];

export default function BookTrip() {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1170px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Left Content */}
          <div className="flex-1">
            {/* Section Header */}
            <p className="mb-2 text-[18px] font-semibold leading-[27px] text-[#5e6282]">
              Easy and Fast
            </p>
            <h2 className="font-[family-name:var(--font-volkhov)] text-[#14183e] text-3xl lg:text-[50px] font-bold leading-tight lg:leading-[64.5px] capitalize mb-8">
              Book your next trip
              <br />
              in 3 easy steps
            </h2>

            {/* Steps */}
            <div className="space-y-8">
              {steps.map((step) => (
                <div key={step.id} className="flex items-start gap-5">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 ${step.bgColor} rounded-[13px] flex items-center justify-center flex-shrink-0`}
                  >
                    {step.icon === "selection" && (
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="1"
                          y="1"
                          width="8"
                          height="8"
                          rx="2"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <rect
                          x="13"
                          y="1"
                          width="8"
                          height="8"
                          rx="2"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <rect
                          x="1"
                          y="13"
                          width="8"
                          height="8"
                          rx="2"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <rect
                          x="13"
                          y="13"
                          width="8"
                          height="8"
                          rx="2"
                          fill="white"
                        />
                      </svg>
                    )}
                    {step.icon === "payment" && (
                      <svg
                        width="22"
                        height="18"
                        viewBox="0 0 22 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 6H21M3 1H19C20.1046 1 21 1.89543 21 3V15C21 16.1046 20.1046 17 19 17H3C1.89543 17 1 16.1046 1 15V3C1 1.89543 1.89543 1 3 1Z"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {step.icon === "taxi" && (
                      <svg
                        width="22"
                        height="19"
                        viewBox="0 0 22 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 15H2C1.44772 15 1 14.5523 1 14V10C1 9.44772 1.44772 9 2 9H20C20.5523 9 21 9.44772 21 10V14C21 14.5523 20.5523 15 20 15H18M6 12H6.01M16 12H16.01M5 9L6.5 4.5C6.81094 3.60557 7.65089 3 8.6 3H13.4C14.3491 3 15.1891 3.60557 15.5 4.5L17 9M6 15C6 16.1046 5.10457 17 4 17C2.89543 17 2 16.1046 2 15C2 13.8954 2.89543 13 4 13C5.10457 13 6 13.8954 6 15ZM20 15C20 16.1046 19.1046 17 18 17C16.8954 17 16 16.1046 16 15C16 13.8954 16.8954 13 18 13C19.1046 13 20 13.8954 20 15Z"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-[#5e6282] text-base font-bold mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[#5e6282] text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Trip Card */}
          <div className="flex-1">
            <div className="relative mx-auto w-full max-w-[485px] lg:h-[459px]">
              {/* Background blur */}
              <div className="pointer-events-none absolute left-[60px] top-0 -z-10 hidden h-[367px] w-[354px] rounded-full bg-[#59b1e6] opacity-40 blur-[150px] lg:block" />

              {/* Main Card */}
              <article className="relative z-10 mx-auto w-full max-w-[370px] rounded-[26px] bg-white px-[25px] pb-[31px] pt-5 shadow-[0_100px_80px_rgba(0,0,0,0.02),0_64.815px_46.852px_rgba(0,0,0,0.02),0_38.519px_25.481px_rgba(0,0,0,0.01),0_20px_13px_rgba(0,0,0,0.01),0_8.148px_6.519px_rgba(0,0,0,0.01),0_1.852px_3.148px_rgba(0,0,0,0)] lg:mx-0">
                <div className="relative mb-[26px] h-[161px] w-full overflow-hidden rounded-[24px]">
                  <Image
                    src="/assets/images/rectangle-17-12370000.png"
                    alt="Trip To Greece"
                    fill
                    className="object-cover"
                  />
                </div>

                <h3 className="mb-[13px] text-[18px] font-normal leading-[22.41px] tracking-[0.27px] text-[#080809]">
                  Trip To Greece
                </h3>

                <div className="mb-[21px] flex items-center text-[16px] font-normal leading-[19.92px] text-[#84829a]">
                  <span className="tracking-[-0.08px]">14-29 June</span>
                  <span className="mx-4 h-4 w-px bg-[#84829a]" />
                  <span className="tracking-[-0.08px]">by Robbin joseph</span>
                </div>

                <div className="mb-[29px] flex items-center gap-[17px]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f5]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.67 2.33C8.85 2.57 6.64 4.6 6.02 7.39C5.86 8.08 5.85 8.76 5.94 9.41C4.84 9.4 3.82 8.78 3.32 7.78C2.64 6.44 2.97 4.87 4.08 3.9C5.14 2.98 6.73 2.79 8.01 3.45C8.73 2.79 10.06 2.35 11.67 2.33Z" fill="#84829A" />
                      <path d="M6.02 7.39C6.64 4.6 8.85 2.57 11.67 2.33C11.5 5.17 9.66 7.64 7.05 8.54C6.67 8.67 6.3 8.76 5.94 9.41C5.85 8.76 5.86 8.08 6.02 7.39Z" fill="#84829A" />
                    </svg>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f5]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.3 2.12L9.92 3.44L6.99 2.11L3.66 3.44L0.7 2.24V11.88L4.05 13.2L7 11.87L10.35 13.2L13.3 12V2.12Z" stroke="#84829A" strokeWidth="1.1" strokeLinejoin="round" />
                      <path d="M4.05 3.44V13.2M7 2.11V11.87M10.35 3.44V13.2" stroke="#84829A" strokeWidth="1.1" />
                    </svg>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f5]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.44 1.56L1.56 6.61L6.79 8.35L8.54 12.44L12.44 1.56Z" fill="#84829A" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[16px] font-normal leading-[19.92px] tracking-[-0.32px] text-[#84829a]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 15H15M2.5 15V5.2H6V15M6 2.7H9.6V15M9.6 7.1H13.5V15" stroke="#84829A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.8 6.9H4.7M3.8 8.9H4.7M3.8 10.9H4.7M7.2 4.7H8.2M7.2 6.7H8.2M7.2 8.7H8.2M10.8 9.2H11.8M10.8 11.2H11.8" stroke="#84829A" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                  <span>24 people going</span>
                </div>

                <button
                  type="button"
                  aria-label="Add to favorites"
                  className="absolute bottom-[32px] right-[25px] text-[#4152ca]"
                >
                  <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 17.8L2.4 10.5C-0.5 7.7 1 2.8 5.2 2.8C7.5 2.8 9 4.1 10 5.4C11 4.1 12.5 2.8 14.8 2.8C19 2.8 20.5 7.7 17.6 10.5L10 17.8Z" stroke="#4152CA" strokeWidth="1.6" fill="none" />
                  </svg>
                </button>
              </article>

              {/* Ongoing Trip Card */}
              <article className="relative z-20 ml-auto mt-[-96px] w-[263px] rounded-[18px] bg-white px-5 pb-[22px] pt-4 shadow-[0_100px_80px_rgba(0,0,0,0.02),0_64.815px_46.852px_rgba(0,0,0,0.02),0_38.519px_25.481px_rgba(0,0,0,0.01),0_20px_13px_rgba(0,0,0,0.01),0_8.148px_6.519px_rgba(0,0,0,0.01),0_1.852px_3.148px_rgba(0,0,0,0)] lg:absolute lg:left-[222px] lg:top-[219px] lg:mt-0">
                <div className="mb-[11px] flex items-start gap-3">
                  <div className="relative h-[50px] w-[50px] flex-shrink-0 overflow-hidden rounded-full">
                    <Image
                      src="/assets/images/image-32-10856000.png"
                      alt="Trip to rome"
                      fill
                      className="scale-[1.15] object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[14px] font-normal leading-[17.43px] tracking-[-0.49px] text-[#84829a]">
                      Ongoing
                    </p>
                    <h4 className="mt-[6px] text-[18px] font-normal leading-[22.41px] tracking-[-0.27px] text-[#080809]">
                      Trip to rome
                    </h4>
                  </div>
                </div>

                <p className="mb-[10px] text-[14px] font-semibold leading-[17.43px] tracking-[-0.77px] text-[#080809]">
                  <span className="text-[#8a79df]">40%</span> completed
                </p>

                <div className="h-[5px] w-[156px] overflow-hidden rounded-[30px] bg-[#f5f5f5]">
                  <div className="h-full w-[73px] rounded-[30px] bg-[#8a79df]" />
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
