import Image from "next/image";
import { Award, Users, Target, Shield } from "lucide-react";
import lol from "../images/lol.png";
import bob from "../images/bob.jpeg";

export function About() {
  return (
    <section className="pt-15 md:pb-20 scroll-mt-25" id="about">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex justify-center">
          <div className="max-w-2xl md:pt-10 flex flex-col items-center text-center">
            <div className="inline-flex justify-center items-center bg-gray-200 px-4 py-2 rounded-3xl">
              <p className="text-md">ABOUT US</p>
            </div>

            <div className="pt-12">
              <h2 className="text-3xl md:text-6xl">
                Londons Specialist Commercial Surveyors
              </h2>
            </div>

            <div className="pt-8">
              <p className="text-lg md:text-2xl">
                Botley Byrne is a well-established firm of building surveyors
                headquartered in the West End and providing nationwide coverage.
                Founded in 2010, our two directors have worked together since
                1989, fostering a company built on strong, long-standing
                relationships.
              </p>
            </div>

            <div className="pt-4">
              <Image src={lol} alt="logo" height={150} width={150} />
            </div>

            <div className="border-b-4 pt-5 opacity-50 border-gray-300 px-190 max-w-full w-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
 