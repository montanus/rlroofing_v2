import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f1e30] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/">
              <Image
                src="/images/rlspencerlogo1.png"
                alt="RL Spencer Roofing"
                width={160}
                height={44}
                className="h-10 w-auto mb-4"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Florida Licensed Roofer and Specialty Structure Contractor serving
              Southwest Florida since 2006. Family owned and operated.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-8 h-8 bg-white/10 hover:bg-[#e85d04] rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-8 h-8 bg-white/10 hover:bg-[#e85d04] rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/70">
                <svg className="w-4 h-4 mt-0.5 text-[#e85d04] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                7614 15th St E, Sarasota, FL 34243
              </li>
              <li>
                <a href="tel:8885076637" className="flex items-center gap-3 text-white/70 hover:text-[#e85d04] transition-colors">
                  <svg className="w-4 h-4 text-[#e85d04] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  (888) 507-6637
                </a>
              </li>
              <li>
                <a href="mailto:office@rlspencerroofing.com" className="flex items-center gap-3 text-white/70 hover:text-[#e85d04] transition-colors">
                  <svg className="w-4 h-4 text-[#e85d04] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  office@rlspencerroofing.com
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-white/50">
                License:{" "}
                <a href="https://www.myfloridalicense.com/LicenseDetail.asp?SID=&id=9E41B174E65B5DCB71619902F289CD99" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors">CCC1333382</a>
                {" "}|{" "}
                <a href="https://www.myfloridalicense.com/LicenseDetail.asp?SID=&id=21573A0453BF7CCEE281C003D36B1EE0" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors">SCC131153192</a>
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Roof Repair", href: "/services/roof-repair" },
                { label: "Roof Replacement", href: "/services/roof-replacement" },
                { label: "Lanai & Screen Enclosures", href: "/services/lanai" },
                { label: "Storm Shutters", href: "/services/shutters" },
                { label: "Carports", href: "/services/carports" },
                { label: "Siding", href: "/services/siding" },
                { label: "Gutters", href: "/services/gutters" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 hover:text-[#e85d04] transition-colors flex items-center gap-2">
                    <span className="text-[#e85d04]">›</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} RL Spencer Roofing. All rights reserved.
          </p>
          <Link href="/privacy-policy" className="text-white/50 hover:text-white/70 text-xs transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
