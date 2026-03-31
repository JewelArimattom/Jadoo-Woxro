"use client";

import Image from "next/image";
import { useState } from "react";

export default function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    console.log("Subscribing:", email);
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="relative mx-auto max-w-[1356px] px-4 lg:min-h-[490px] lg:px-0">
        {/* Decorative plus pattern (replaced with provided image) */}
        <div className="pointer-events-none absolute bottom-0 right-0 hidden lg:block">
          <Image
            src="/assets/images/Group 5.png"
            alt=""
            width={153}
            height={166}
            className="object-contain"
          />
        </div>

        <div className="relative mx-auto max-w-[1170px] lg:mt-[13px]">
          <div className="relative overflow-hidden rounded-[20px] bg-[rgba(223,215,249,0.2)] px-6 py-10 lg:h-[407px] lg:rounded-tl-[129px] lg:rounded-tr-[20px] lg:rounded-br-[20px] lg:rounded-bl-[20px] lg:pb-[78px] lg:pt-[79px]">
          {/* Decorative circles - left */}
          <div className="absolute -left-[87px] top-[46px] hidden h-[361px] w-[480px] opacity-10 lg:block">
            <div className="relative w-full h-full">
              {[252, 282, 308, 332, 354, 389].map((size, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border border-[#6246e5]"
                  style={{
                    width: size,
                    height: size,
                    left: `${[110, 108, 106, 110, 114, 114][i]}px`,
                    top: `${[202, 177, 156, 136, 117, 86][i]}px`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Decorative circles - right */}
          <div className="absolute right-0 top-0 hidden h-[352px] w-[264px] opacity-10 lg:block">
            <div className="relative w-full h-full">
              {[185, 206, 226, 243, 259, 285].map((size, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border border-[#6246e5]"
                  style={{
                    width: size,
                    height: size,
                    left: `${[147, 129, 113, 98, 84, 62][i]}px`,
                    top: `${[86, 66, 48, 28, 9, -17][i]}px`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <h2 className="mx-auto max-w-[881px] text-[24px] font-semibold leading-tight text-[#5e6282] lg:text-[33px] lg:leading-[54px]">
              Subscribe to get information, latest news and other
              <br className="hidden lg:block" />
              interesting offers about Jadoo
            </h2>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:mt-[74px] lg:gap-6"
            >
              <div className="relative w-full sm:w-auto">
                <div className="absolute left-6 top-1/2 -translate-y-1/2">
                  <svg
                    width="21"
                    height="18"
                    viewBox="0 0 21 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="19"
                      height="16"
                      rx="4"
                      stroke="#39425d"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M4 6L10.5 10.5L17 6"
                      stroke="#39425d"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full sm:w-[421px] h-[68px] pl-16 pr-6 rounded-[10px] bg-white text-[#39425d] placeholder-[#39425d] font-[family-name:var(--font-montserrat)] text-sm focus:outline-none focus:ring-2 focus:ring-[#6246e5]/30"
                  required
                />
              </div>
              <button
                type="submit"
                className="h-[68px] w-full rounded-[10px] bg-gradient-to-b from-[#ff946d] to-[#ff7d68] font-[family-name:var(--font-open-sans)] text-[17px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_28px_rgba(255,125,104,0.35)] active:translate-y-0 sm:w-[180px]"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

          {/* Send/Share icon - positioned outside overflow-hidden container */}
          <button
            type="button"
            aria-label="Share"
            className="absolute -top-[22px] right-[50px] hidden h-[70px] w-[70px] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_10px_30px_rgba(117,91,199,0.4)] active:scale-95 lg:block rounded-full"
          >
            <Image
              src="/assets/images/Group 77.png"
              alt=""
              width={70}
              height={70}
              className="h-full w-full object-contain drop-shadow-lg"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
