import logo from "../images/bob.jpeg"
import Image from "next/image"
import Link from "next/link";

export function Hero(){


  return (
    <>
      <section className="bg-blue-950 " id="hero">
        <div className="container mx-auto pt-30">
          <div
            className="flex items-center w-full mx-auto justify-center pt-50
          "
          >
            <p className="text-white md:text-7xl md:max-w-2xl text-center text-5xl max-w-md">
              Chartered Building Surveyors
            </p>
          </div>
          <div className="flex items-center justify-center pt-8">
            <p className="text-white md:text-2xl md:max-w-4xl text-center text-xl max-w-sm">
              Excellence in surverying for discerning clients accross London
            </p>
          </div>
          <div className="flex items-center justify-center pt-12">
            
                <a href="#portfolio" className="hover:bg-gray-300 active:scale-95 transition px-12 py-3.5 md:py-4 md:px-18 rounded-3xl bg-white">Our Projects</a>          
          </div>
          <div className="pt-50">
            
          </div>
        </div>
      </section>
    </>
  );
}