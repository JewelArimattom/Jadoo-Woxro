"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 lg:px-0">
      <div className="max-w-[1170px] mx-auto py-8 lg:py-12">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-[#181e4b] text-2xl lg:text-[28px] font-bold tracking-tight">
              Jadoo
            </span>
            <span className="text-[#f1a501] text-2xl lg:text-[28px] font-bold">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            <Link
              href="#destinations"
              className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
            >
              Desitnations
            </Link>
            <Link
              href="#hotels"
              className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
            >
              Hotels
            </Link>
            <Link
              href="#flights"
              className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
            >
              Flights
            </Link>
            <Link
              href="#bookings"
              className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
            >
              Bookings
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/login"
              className="text-[#212832] text-[17px] font-medium hover:text-[#f1a501] transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="border border-[#212832] rounded-[5px] px-6 py-2 text-[#212832] text-[17px] font-medium hover:bg-[#212832] hover:text-white transition-colors"
            >
              Sign up
            </Link>
            <div className="flex items-center gap-1 cursor-pointer group">
              <span className="text-[#212832] text-[17px] font-medium group-hover:text-[#f1a501] transition-colors">
                EN
              </span>
              <svg
                width="9"
                height="5"
                viewBox="0 0 9 5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1"
              >
                <path
                  d="M1 1L4.5 4L8 1"
                  stroke="#212832"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {mobileMenuOpen ? (
                <path
                  d="M6 18L18 6M6 6L18 18"
                  stroke="#212832"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M4 6H20M4 12H20M4 18H20"
                  stroke="#212832"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="#destinations"
                className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
              >
                Desitnations
              </Link>
              <Link
                href="#hotels"
                className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
              >
                Hotels
              </Link>
              <Link
                href="#flights"
                className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
              >
                Flights
              </Link>
              <Link
                href="#bookings"
                className="text-[#212832] text-[17px] hover:text-[#f1a501] transition-colors"
              >
                Bookings
              </Link>
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Link
                  href="/login"
                  className="text-[#212832] text-[17px] font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="border border-[#212832] rounded-[5px] px-6 py-2 text-[#212832] text-[17px] font-medium"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
