import Image from "next/image";
import { Award, Users, Target, Shield } from "lucide-react";
import lol from "../images/lol.png";
import bob from "../images/bob.jpeg";

export function About() {
  return (
    <>
      <section className="pt-15 md:pb-20 scroll-mt-25" id="about">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="hidden md:flex md:mb-20 justify-center items-center">
              <Image src={bob} alt="logo" height={1000} width={700} />
            </div>

            <div className="flex justify-center md:justify-start">
              <div className="max-w-lg md:pt-10 ">
                <div className="inline-flex  justify-center items-center bg-gray-200 px-4 py-2 rounded-3xl ">
                  <p className="text-sm text-center ">ABOUT US</p>
                </div>

                <div className="pt-12">
                  <p className="text-3xl md:text-5xl">
                    Londons Specalist Commerical Surveyors
                  </p>
                </div>

                <div className="pt-8">
                  <p className="text-lg md:text-xl">
                    Botley Byrne is a well-established firm of building
                    surveyors headquartered in the West End and providing
                    nationwide coverage. Founded in 2010, our two directors have
                    worked together since 1989, fostering a company built on
                    strong, long-standing relationships.
                  </p>
                </div>

                <div className="pt-4 ">
                  <Image src={lol} alt="logo" height={150} width={150} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
