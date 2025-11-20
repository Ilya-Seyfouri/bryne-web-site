import { Building2, Mail, Phone, MapPin, Linkedin } from "lucide-react";

export function Footer2() {
  return (
    <section className="" id="contact">
      <footer className="bg-[#002147] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 lg:gap-80 mb-12 sm:mb-16">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#002147]" />
                </div>
                <div>
                  <div className="text-white tracking-tight text-sm sm:text-base">
                    BOTLEY BYRNE
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-white/60 tracking-[0.2em] uppercase">
                    London
                  </div>
                </div>
              </div>
              <p className="text-white/70 mb-6 sm:mb-8 max-w-sm leading-relaxed text-sm sm:text-base">
                Chartered Building Surveyors specialising in commercial and
                office properties across London.
              </p>
            </div>

            {/* Quick Links */}
            <div className="hidden lg:block">
              <h4 className="text-white mb-4 sm:mb-6 text-xs sm:text-sm tracking-[0.2em] uppercase">
                Services
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>

                  <a
                  
                    href="#services"
                    className="text-white/60 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    Building Surveys
                  </a>
                </li>
                <li>
                  <a
                  
                    href="#services"
                    className="text-white/60 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    Dilapidations
                  </a>
                </li>
                <li>
                  <a
                  
                    href="#services"
                    className="text-white/60 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    Party Wall Matters
                  </a>
                </li>
                <li>
                  <a
                  
                    href="#services"
                    className="text-white/60 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    Project Management
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-1">
              <h4 className="text-white mb-4 sm:mb-6 text-xs sm:text-sm tracking-[0.2em] uppercase">
                Contact
              </h4>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-2 sm:gap-3 text-white/60 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                  <span>Central London, UK</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3 text-white/60 text-sm sm:text-base">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                  <span>020 3178 8099</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3 text-white/60 text-sm w-full sm:text-base">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                  <span className="break-all">
                    michaelbyrne@botleybyrne.co.uk
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/40">
              <p className="text-center sm:text-left">
                © 2025 Premier Building Surveyors. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <a
                
                  href="#"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  RICS Regulated
                </a>
                <a
                
                  href="#"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Privacy Policy
                </a>
                <a
                
                  href="#"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  Terms & Conditions
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}