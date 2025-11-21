"use client"
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const expertise = [
  {
    category: "Property Types",
    items: [
      "Grade A Office Spaces",
      "Corporate Headquarters",
      "Mixed-Use Developments",
      "Retail & Commercial",
      "Industrial & Warehouse",
      "Listed Buildings",
    ]
  },
  {
    category: "Client Sectors",
    items: [
      "Financial Services",
      "Technology & Media",
      "Legal & Professional",
      "Healthcare & Medical",
      "Government & Public Sector",
      "Real Estate Investors",
    ]
  },
];


export function Expertise(){
    const [activeCategory, setActiveCategory] = useState(0)


    return (
      <>
        <section className="pt-15">
          <div className="container mx-auto bg-blue-950">
            <div className="md:grid-cols-2 md:flex md:justify-between md:px-30">
              <div>
                <div className="flex pt-15 items-center justify-start">
                  <p className="text-white text-center text-3xl md:text-5xl px-4">
                    Proven Track Record
                  </p>
                </div>

                <div className="pt-5 px-4 flex items-center justify-start max-w-sm md:max-w-lg">
                  <p className="text-white/60 md:text-xl ">
                    Over two decades of expirence serving Londons commerical
                    property sector.
                  </p>
                </div>

                <div className="px-5 pt-10">
                  <div className="border-l-3 border-l-white/70 px-4">
                    <p className="text-5xl text-white md:text-6xl">£2.5B +</p>
                    <p className="text-white/60 text-sm pt-2">
                      PROPERTY VALUE SURVEYED
                    </p>
                  </div>
                </div>
                <div className="px-5 pt-10">
                  <div className="border-l-3 border-l-white/70 px-4">
                    <p className="text-5xl text-white md:text-6xl">150 +</p>
                    <p className="text-white/60 text-sm pt-2">ACTIVE CLIENTS</p>
                  </div>
                </div>
                <div className="px-5 pt-10">
                  <div className="border-l-3 border-l-white/70 px-4">
                    <p className="text-5xl text-white md:text-6xl">RICS</p>
                    <p className="text-white/60 text-sm pt-2">
                      REGULATED PRACTICE
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="lg:col-span-3 px-8 pt-15">
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-8 md:p-12">
                    <div className="flex gap-4 items-center md:px-40 justify-center sm:gap-6 mb-8 sm:mb-10 border-b border-white/10 overflow-x-auto pb-4 -mx-2 px-2">
                      {expertise.map((item, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveCategory(index)}
                          className={`pb-3 sm:pb-4 transition-colors whitespace-nowrap text-sm sm:text-base min-w-[120px] sm:min-w-0 ${
                            activeCategory === index
                              ? "text-white border-b-2 border-white"
                              : "text-white/40 hover:text-white/70"
                          }`}
                        >
                          {item.category}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      {expertise[activeCategory].items.map((item, index) => (
                        <div
                          key={index}
                          className="text-base sm:text-lg text-white/80 hover:text-white transition-colors cursor-default py-2 sm:py-3 border-b border-white/5 last:border-0"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-20"></div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
}