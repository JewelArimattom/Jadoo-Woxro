import Image from "next/image";

const logos = [
  {
    id: 1,
    src: "/assets/images/image-27-14330000.png",
    alt: "Partner logo 1",
    width: 130,
    height: 130,
  },
  {
    id: 2,
    src: "/assets/images/image-28-14340000.png",
    alt: "Partner logo 2",
    width: 173,
    height: 110,
  },
  {
    id: 3,
    src: "/assets/images/image-29-14370000.png",
    alt: "Partner logo 3",
    width: 162,
    height: 162,
    featured: true,
  },
  {
    id: 4,
    src: "/assets/images/image-30-14380000.png",
    alt: "Partner logo 4",
    width: 162,
    height: 32,
  },
  {
    id: 5,
    src: "/assets/images/image-31-14390000.png",
    alt: "Partner logo 5",
    width: 94,
    height: 21,
  },
];

export default function Logos() {
  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="max-w-[1170px] mx-auto px-4 lg:px-0">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className={`relative flex items-center justify-center ${
                logo.featured
                  ? "bg-white rounded-[10px] shadow-[0_100px_80px_rgba(0,0,0,0.02)] p-4"
                  : ""
              }`}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
