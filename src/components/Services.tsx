import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Calculated Weather",
    description: "Built Wicket longer admire do barton vanity itself do in it.",
    icon: "satellite",
  },
  {
    id: 2,
    title: "Best Flights",
    description: "Engrossed listening. Park gate sell they west hard for the.",
    icon: "plane",
    active: true,
  },
  {
    id: 3,
    title: "Local Events",
    description: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
    icon: "mic",
  },
  {
    id: 4,
    title: "Customization",
    description: "We deliver outsourced aviation services for military customers",
    icon: "settings",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Plus pattern decoration - top right */}
      <div className="absolute top-16 right-16 hidden lg:block">
        <Image
          src="/assets/images/plus-pattern.png"
          alt=""
          width={180}
          height={120}
          className="object-contain opacity-80"
        />
      </div>

      <div className="max-w-[1170px] mx-auto px-4 lg:px-0">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-[#5e6282] text-lg font-semibold uppercase tracking-wide mb-2">
            CATEGORY
          </p>
          <h2 className="font-[family-name:var(--font-volkhov)] text-[#14183e] text-3xl lg:text-[50px] font-bold leading-tight capitalize">
            We Offer Best Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative"
            >
              {/* Orange rectangle decoration - behind card for active */}
              {service.active && (
                <div className="absolute -left-4 -bottom-4 w-[100px] h-[100px] hidden lg:block" style={{ zIndex: 0 }}>
                  <Image
                    src="/assets/images/orange-rect.png"
                    alt=""
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </div>
              )}

              {/* Main Card */}
              <div
                className={`group relative text-center p-6 lg:p-8 rounded-[36px] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(20,24,62,0.12)] ${
                  service.active
                    ? "bg-white shadow-[0_100px_80px_rgba(0,0,0,0.02),0_20px_30px_rgba(0,0,0,0.04)]"
                    : "bg-transparent hover:bg-white"
                }`}
                style={{ zIndex: 1 }}
              >
                {/* Icon container */}
                <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  {service.icon === "satellite" && (
                    <Image
                      src="/assets/images/satellite-icon.png"
                      alt="Weather"
                      width={90}
                      height={80}
                      className="object-contain"
                    />
                  )}
                  {service.icon === "plane" && (
                    <Image
                      src="/assets/images/flight-icon.png"
                      alt="Flights"
                      width={120}
                      height={100}
                      className="object-contain"
                    />
                  )}
                  {service.icon === "mic" && (
                    <Image
                      src="/assets/images/mic-icon.png"
                      alt="Events"
                      width={70}
                      height={80}
                      className="object-contain"
                    />
                  )}
                  {service.icon === "settings" && (
                    <Image
                      src="/assets/images/settings-icon.png"
                      alt="Customization"
                      width={80}
                      height={70}
                      className="object-contain"
                    />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-open-sans)] text-[#1e1d4c] text-xl font-semibold mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#5e6282] text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
