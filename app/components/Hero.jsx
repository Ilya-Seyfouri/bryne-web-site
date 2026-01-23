import logo from "../images/bob.jpeg";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="bg-blue-950" id="hero">
      <div className="container mx-auto px-4">
        {/* Hero Content */}
        <div className="pb-20">
          <div className="flex items-center w-full mx-auto justify-center pt-50">
            <h1 className="text-white md:text-7xl md:max-w-2xl text-center text-5xl max-w-md">
              Chartered Building Surveyors
            </h1>
          </div>

          <div className="flex items-center justify-center pt-8">
            <p className="text-white md:text-2xl md:max-w-4xl text-center text-xl max-w-sm">
              Excellence in surveying for discerning clients across London
            </p>
          </div>

          <div className="flex items-center justify-center pt-12">
            <a
            
              href="#portfolio"
              className="hover:bg-gray-300 active:scale-95 transition px-12 py-3.5 md:py-4 md:px-18 rounded-3xl bg-white font-medium"
            >
              Our Projects
            </a>
          </div>
        </div>

        {/* Value Metrics - Horizontal Layout */}
        <div className="pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/20 hover:bg-white/15 transition-all">
              <p className="text-4xl md:text-5xl text-white font-bold">
                £2.5B+
              </p>
              <p className="text-white/70 text-sm mt-2 uppercase tracking-wider">
                Property Value Surveyed
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/20 hover:bg-white/15 transition-all">
              <p className="text-4xl md:text-5xl text-white font-bold">150+</p>
              <p className="text-white/70 text-sm mt-2 uppercase tracking-wider">
                Active Clients
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/20 hover:bg-white/15 transition-all">
              <p className="text-4xl md:text-5xl text-white font-bold">RICS</p>
              <p className="text-white/70 text-sm mt-2 uppercase tracking-wider">
                Regulated Practice
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}