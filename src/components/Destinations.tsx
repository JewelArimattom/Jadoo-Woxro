import Image from "next/image";

const destinations = [
  {
    id: 1,
    name: "Rome, Italty",
    price: "$5,42k",
    duration: "10 Days Trip",
    image: "/assets/images/rectangle-14-11690000.png",
  },
  {
    id: 2,
    name: "London, UK",
    price: "$4.2k",
    duration: "12 Days Trip",
    image: "/assets/images/rectangle-14-11790000.png",
  },
  {
    id: 3,
    name: "Full Europe",
    price: "$15k",
    duration: "28 Days Trip",
    image: "/assets/images/rectangle-14-11590000.png",
  },
];

export default function Destinations() {
  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-white py-16 lg:py-24"
    >
      <div className="relative mx-auto max-w-[1102px] px-4 lg:px-0">
        {/* Decorative spiral on right */}
        <div className="pointer-events-none absolute right-[-44px] top-[322px] z-0 hidden lg:block">
          <Image
            src="/assets/images/Decore (2).png"
            alt=""
            width={96}
            height={252}
            className="object-contain"
          />
        </div>

        {/* Section Header */}
        <div className="mb-12 text-center lg:mb-[60px]">
          <p className="mb-2 text-[18px] font-semibold leading-[27px] text-[#5e6282]">
            Top Selling
          </p>
          <h2 className="font-[family-name:var(--font-volkhov)] text-[36px] font-bold leading-tight text-[#14183e] lg:text-[50px] lg:leading-[64.5px]">
            Top Destinations
          </h2>
        </div>

        {/* Destinations Grid */}
        <div className="relative z-10 grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[35px]">
          {destinations.map((destination) => (
            <article
              key={destination.id}
              className="group w-full max-w-[315px] overflow-hidden rounded-[24px] bg-white shadow-[0_100px_80px_rgba(0,0,0,0.02),0_64.815px_46.852px_rgba(0,0,0,0.02),0_38.519px_25.481px_rgba(0,0,0,0.01),0_20px_13px_rgba(0,0,0,0.01),0_8.148px_6.519px_rgba(0,0,0,0.01),0_1.852px_3.148px_rgba(0,0,0,0)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(20,24,62,0.15)]"
            >
              <div className="relative h-[327px] w-full overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="origin-top scale-[1.5] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.6]"
                />
              </div>

              <div className="flex h-[130px] flex-col justify-center px-5">
                <div className="mb-[18px] flex items-center justify-between">
                  <h3 className="text-[18px] font-normal leading-[22.41px] text-[#5e6282]">
                    {destination.name}
                  </h3>
                  <span className="text-[18px] font-normal leading-[22.41px] text-[#5e6282]">
                    {destination.price}
                  </span>
                </div>

                <div className="flex items-center gap-[11px]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.22 1.78L1.78 7.56L7.11 9.33L9.33 14.22L14.22 1.78Z"
                      fill="#080809"
                    />
                  </svg>
                  <span className="text-[16px] font-normal leading-[19.92px] text-[#5e6282]">
                    {destination.duration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
