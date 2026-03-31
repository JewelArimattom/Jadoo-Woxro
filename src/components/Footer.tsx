import Link from "next/link";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Mobile", href: "/mobile" },
    ],
    width: "w-[108px]",
  },
  {
    title: "Contact",
    links: [
      { label: "Help/FAQ", href: "/help" },
      { label: "Press", href: "/press" },
      { label: "Affilates", href: "/affiliates" },
    ],
    width: "w-[89px]",
  },
  {
    title: "More",
    links: [
      { label: "Airlinefees", href: "/airline-fees" },
      { label: "Airline", href: "/airline" },
      { label: "Low fare tips", href: "/low-fare-tips" },
    ],
    width: "w-[114px]",
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white py-14 lg:py-0 lg:pt-[8px] lg:pb-[38px]">
      <div className="pointer-events-none absolute bottom-[-160px] right-[-135px] hidden h-[497px] w-[479px] rounded-full bg-[#d5aee4] opacity-25 blur-[150px] lg:block" />

      <div className="relative z-10 mx-auto max-w-[1060px] px-4 lg:px-0">
        <div className="lg:flex lg:items-start">
          {/* Company Description */}
          <div className="w-full max-w-[207px]">
            <Link
              href="/"
              className="inline-block font-[family-name:var(--font-poppins)] text-[44px] font-normal leading-[66px] text-[#181e4b]"
            >
              Jadoo.
            </Link>
            <p className="mt-[19px] text-[13px] font-normal leading-[16.185px] text-[#5e6282]">
              Book your trip in minute, get full
              <br />
              Control for much longer.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 lg:mt-[21px] lg:ml-[83px] lg:flex lg:w-[474px] lg:justify-between lg:gap-0">
            {footerColumns.map((section) => (
              <div key={section.title} className={section.width}>
                <h3 className="text-[21px] font-bold leading-[26.145px] text-[#080809]">
                  {section.title}
                </h3>
                <ul className="mt-[34px] space-y-[12px]">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[18px] font-normal leading-[22.41px] text-[#5e6282] transition-colors hover:text-[#df6951]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social & App Store */}
          <div className="mt-10 w-full max-w-[214px] lg:mt-[21px] lg:ml-[82px]">
            {/* Social Icons */}
            <div className="ml-[2px] flex items-center gap-[25px]">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-[41px] w-[41px] items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-transform hover:scale-105"
              >
                <svg width="6" height="13" viewBox="0 0 6 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.108 2.159H6V0.092C5.834 0.063 5.263 0 4.596 0C3.205 0 2.245 0.906 2.245 2.572V4.373H0.399V6.69H2.245V12.69H4.503V6.69H6.273L6.555 4.374H4.502V2.802C4.503 2.131 4.681 1.682 5.589 1.682L5.108 2.159Z" fill="#080809" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#b8d2f1_0%,#f289aa_17%,#c68bf0_29%,#d164da_43%,#c963e8_61%,#bfc2e8_72%,#ffc999_80%,#d0d8c9_88%,#bad0f1_93%,#ced8cb_100%)] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-transform hover:scale-105"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.333 1.333H4.667A3.333 3.333 0 0 0 1.333 4.667v6.666a3.333 3.333 0 0 0 3.334 3.334h6.666a3.333 3.333 0 0 0 3.334-3.334V4.667a3.333 3.333 0 0 0-3.334-3.334Z" stroke="white" strokeWidth="1.5" />
                  <path d="M10.647 7.56a2.96 2.96 0 0 1-.251 1.639 2.96 2.96 0 0 1-3.019 1.38 2.96 2.96 0 0 1-1.482-.753A2.96 2.96 0 0 1 5.14 8.344a2.96 2.96 0 0 1 3.255-3.034 2.96 2.96 0 0 1 2.252 2.25Z" stroke="white" strokeWidth="1.5" />
                  <path d="M11.667 4.333h.007" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-[41px] w-[41px] items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-transform hover:scale-105"
              >
                <svg width="16" height="13" viewBox="0 0 16 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.743 1.538c-.568.252-1.178.425-1.818.513a3.174 3.174 0 0 0 1.392-1.74 6.352 6.352 0 0 1-1.994.76A3.164 3.164 0 0 0 8.78 3.228c0 .248.028.49.082.722A8.98 8.98 0 0 1 1.246.645a3.137 3.137 0 0 0-.428 1.6c0 1.102.561 2.073 1.41 2.637a3.177 3.177 0 0 1-1.42-.4v.038c0 1.527 1.095 2.805 2.548 3.095-.265.07-.537.108-.81.108-.197 0-.388-.02-.575-.057a3.176 3.176 0 0 0 2.948 2.208 8.995 8.995 0 0 1-5.2 1.317A8.968 8.968 0 0 0 5.07 12.62c5.923 0 9.158-4.847 9.158-9.033 0-.137-.003-.273-.01-.408a6.447 6.447 0 0 0 1.586-1.64l-.061-.001Z" fill="#080809" />
                </svg>
              </a>
            </div>

            {/* Discover App */}
            <p className="mt-[26px] ml-[2px] text-[20px] font-normal leading-[24.9px] tracking-[0.1px] text-[#5e6282]">
              Discover our app
            </p>
            <div className="mt-4 flex items-center gap-[7px]">
              <a
                href="#"
                className="group flex h-[35px] w-[107px] items-center rounded-[17.5px] bg-[#080809] pl-[17px] pr-[10px] transition-transform hover:translate-y-[-1px]"
                aria-label="Get it on Google Play"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.57104 0.256592C1.22213 0.618621 1.01758 1.18313 1.01758 1.90665V18.0938C1.01758 18.8173 1.22213 19.3818 1.57104 19.7438L1.64171 19.8108L10.8064 10.6461V10.5003V10.3544L1.64171 1.18967L1.57104 0.256592Z"
                    fill="#2196F3"
                  />
                  <path
                    d="M13.8607 13.7012L10.8066 10.6461V10.5003V10.3544L13.8617 7.29932L13.9507 7.35042L17.5693 9.42232C18.5996 10.0056 18.5996 10.9949 17.5693 11.5792L13.9507 13.6502L13.8607 13.7012Z"
                    fill="#FFC107"
                  />
                  <path
                    d="M13.9508 13.6503L10.8068 10.5003L1.57129 19.7438C1.91049 20.1068 2.46618 20.1588 3.10438 19.7948L13.9508 13.6503Z"
                    fill="#F44336"
                  />
                  <path
                    d="M13.9508 7.35034L3.10438 1.20584C2.46618 0.841814 1.91049 0.89471 1.57129 1.25674L10.8068 10.5002L13.9508 7.35034Z"
                    fill="#4CAF50"
                  />
                </svg>
                <div className="ml-[6px] leading-none text-white">
                  <p className="text-[5px] font-semibold uppercase tracking-[0.7px]">GET IT ON</p>
                  <p className="mt-[2px] text-[8px] font-semibold uppercase tracking-[0.25px]">Google Play</p>
                </div>
              </a>

              <a
                href="#"
                className="group flex h-[35px] w-[100px] items-center rounded-[17.5px] bg-[#080809] pl-[17px] pr-[10px] transition-transform hover:translate-y-[-1px]"
                aria-label="Available on the Apple Store"
              >
                <svg
                  width="14"
                  height="16"
                  viewBox="0 0 14 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.6 8.6c0-1.4.8-2.1 1.5-2.5-.4-.6-1.1-1-2-1-.9 0-1.5.4-2 .4-.5 0-1.2-.4-1.9-.4-1.6 0-3.1 1.4-3.1 3.7 0 1.4.5 2.9 1.2 3.8.6.8 1.1 1.4 1.9 1.4.7 0 1-.4 1.9-.4.9 0 1.1.4 1.9.4.8 0 1.3-.6 1.9-1.4.4-.6.6-1.1.8-1.7-1-.4-2-1.2-2-2.9ZM9.3 3.8c.5-.6.8-1.3.7-2.1-.7.1-1.5.5-2 1-.4.5-.8 1.2-.7 2 .8.1 1.5-.3 2-.9Z"
                    fill="white"
                  />
                </svg>
                <div className="ml-[6px] leading-none text-white">
                  <p className="text-[5px] font-semibold tracking-[0.35px]">Available on the</p>
                  <p className="mt-[2px] text-[8px] font-semibold">Apple Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 text-center text-[14px] font-normal leading-[17.43px] text-[#5e6282] lg:mt-[84px]">
          All rights reserved@jadoo.co
        </div>
      </div>
    </footer>
  );
}
