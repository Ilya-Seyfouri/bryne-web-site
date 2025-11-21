"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import photo1 from "../images/Office/1.jpeg";
import photo1a from "../images/Office/1a.jpeg";
import photo1b from "../images/Office/1b.jpeg";
import photo2 from "../images/Office/2.jpeg";
import photo2b from "../images/Office/2b.jpeg";
import photo3 from "../images/Office/3.jpeg";
import photo4 from "../images/Office/4.jpeg";
import photo5 from "../images/Office/5.jpeg";
import photo5a from "../images/Office/5a.jpeg";
import photo6 from "../images/Office/6.jpeg";
import photo6a from "../images/Office/6a.jpeg";
import photo7 from "../images/Office/7.jpeg";
import photo7b from "../images/Office/7b.jpeg";
import photo8 from "../images/Office/8.jpeg";
import photo8b from "../images/Office/8b.jpeg";
import photo9 from "../images/Office/9.jpeg";
import photo9a from "../images/Office/9a.jpeg";
import photo10 from "../images/Office/10.jpeg";
import photo11 from "../images/Office/11.jpeg";
import photo11a from "../images/Office/11a.jpeg";
import photo12 from "../images/Office/12.jpeg";
import photo13 from "../images/Office/13.jpeg";
import photo13a from "../images/Office/13a.jpeg";
import photo13b from "../images/Office/13b.jpeg";
import photo13d from "../images/Office/13d.jpeg";
import photo14 from "../images/Office/14.jpeg";
import photo14b from "../images/Office/14b.jpeg";
import photo15 from "../images/Office/15.jpeg";
import photo15a from "../images/Office/15a.jpeg";
import photo15c from "../images/Office/15c.jpeg";
import photo16a from "../images/Office/16a.jpeg";
import photo16b2 from "../images/Office/16b2.jpeg";
import photo17 from "../images/Office/17.jpeg";
import photo17b from "../images/Office/17b.jpeg";
import photo17c from "../images/Office/17c.jpeg";
import photo18 from "../images/Office/18.jpeg";
import photo18b from "../images/Office/18b.jpeg";

import residential_photo1 from "../images/Residential/1.jpeg";
import residential_photo1a from "../images/Residential/1a.jpeg";
import residential_photo2 from "../images/Residential/2.jpg";
import residential_photo3 from "../images/Residential/3.jpg";
import residential_photo4 from "../images/Residential/4.jpeg";
import residential_photo5 from "../images/Residential/5.jpg";
import residential_photo6 from "../images/Residential/6.jpg";
import residential_photo6a from "../images/Residential/6a.jpg";
import residential_photo6b from "../images/Residential/6b.jpeg";
import residential_photo6c from "../images/Residential/6c.jpeg";
import residential_photo7 from "../images/Residential/7.jpg";
import residential_photo8 from "../images/Residential/8.jpeg";
import residential_photo8a from "../images/Residential/8a.jpeg";
import residential_photo9 from "../images/Residential/9.jpeg";
import residential_photo9a from "../images/Residential/9a.jpeg";
import residential_photo10 from "../images/Residential/10.jpeg";
import residential_photo11 from "../images/Residential/11.jpeg";
import residential_photo11a from "../images/Residential/11a.jpeg";
import residential_photo11b from "../images/Residential/11b.jpeg";
import residential_photo11c from "../images/Residential/11c.jpeg";
import residential_photo11d from "../images/Residential/11d.jpeg";
import residential_photo12 from "../images/Residential/12.jpeg";
import residential_photo12a from "../images/Residential/12a.jpeg";
import residential_photo12b from "../images/Residential/12b.jpeg";
import residential_photo13 from "../images/Residential/13.jpeg";
import residential_photo13a from "../images/Residential/13a.jpeg";
import residential_photo14 from "../images/Residential/14.jpeg";
import residential_photo14a from "../images/Residential/14a.jpeg";
import residential_photo14b from "../images/Residential/14b.jpeg";
import residential_photo14c from "../images/Residential/14c.jpeg";
import residential_photo15 from "../images/Residential/15.jpeg";
import residential_photo15a from "../images/Residential/15a.jpeg";
import residential_photo15b from "../images/Residential/15b.jpeg";
import residential_photo16 from "../images/Residential/16.jpeg";
import residential_photo16a from "../images/Residential/16a.jpeg";
import residential_photo16b from "../images/Residential/16b.jpeg";
import residential_photo17 from "../images/Residential/17.jpeg";
import residential_photo17a from "../images/Residential/17a.jpeg";
import residential_photo17b from "../images/Residential/17b.jpeg";
import residential_photo17c from "../images/Residential/17c.jpeg";
import residential_photo18 from "../images/Residential/18.jpeg";
import residential_photo18a from "../images/Residential/18a.jpeg";
import residential_photo18b from "../images/Residential/18b.jpeg";
import residential_photo19 from "../images/Residential/19.jpeg";
import residential_photo19a from "../images/Residential/19a.jpeg";
import residential_photo19b from "../images/Residential/19b.jpeg";
import residential_photo19c from "../images/Residential/19c.jpeg";
import residential_photo19d from "../images/Residential/19d.jpeg";
import residential_photo20 from "../images/Residential/20.jpeg";
import residential_photo21a from "../images/Residential/21a.jpeg";
import residential_photo21b from "../images/Residential/21b.jpeg";
import residential_photo22 from "../images/Residential/22.jpeg";
import residential_photo22a from "../images/Residential/22a.jpeg";
import residential_photo22b from "../images/Residential/22b.jpeg";
import residential_photo22c from "../images/Residential/22c.jpeg";
import residential_photo22d from "../images/Residential/22d.jpeg";
import residential_photo22e from "../images/Residential/22e.jpeg";
import residential_photo23 from "../images/Residential/23.jpeg";

const residentialGroups = [
  {
    id: 1,
    photos: [residential_photo1, residential_photo1a],
    category: "Residential",
    title: "Project Title 1",
    desc: "Project description goes here",
  },
  {
    id: 2,
    photos: [residential_photo2],
    category: "Residential",
    title: "Project Title 2",
    desc: "Project description goes here",
  },
  {
    id: 3,
    photos: [residential_photo3],
    category: "Residential",
    title: "Project Title 3",
    desc: "Project description goes here",
  },
  {
    id: 4,
    photos: [residential_photo4],
    category: "Residential",
    title: "Project Title 4",
    desc: "Project description goes here",
  },
  {
    id: 5,
    photos: [residential_photo5],
    category: "Residential",
    title: "Project Title 5",
    desc: "Project description goes here",
  },
  {
    id: 6,
    photos: [
      residential_photo6,
      residential_photo6a,
      residential_photo6b,
      residential_photo6c,
    ],
    category: "Residential",
    title: "Project Title 6",
    desc: "Project description goes here",
  },
  {
    id: 7,
    photos: [residential_photo7],
    category: "Residential",
    title: "Project Title 7",
    desc: "Project description goes here",
  },
  {
    id: 8,
    photos: [residential_photo8, residential_photo8a],
    category: "Residential",
    title: "Project Title 8",
    desc: "Project description goes here",
  },
  {
    id: 9,
    photos: [residential_photo9, residential_photo9a],
    category: "Residential",
    title: "Project Title 9",
    desc: "Project description goes here",
  },
  {
    id: 10,
    photos: [residential_photo10],
    category: "Residential",
    title: "Project Title 10",
    desc: "Project description goes here",
  },
  {
    id: 11,
    photos: [
      residential_photo11,
      residential_photo11a,
      residential_photo11b,
      residential_photo11c,
      residential_photo11d,
    ],
    category: "Residential",
    title: "Project Title 11",
    desc: "Project description goes here",
  },
  {
    id: 12,
    photos: [residential_photo12, residential_photo12a, residential_photo12b],
    category: "Residential",
    title: "Project Title 12",
    desc: "Project description goes here",
  },
  {
    id: 13,
    photos: [residential_photo13, residential_photo13a],
    category: "Residential",
    title: "Project Title 13",
    desc: "Project description goes here",
  },
  {
    id: 14,
    photos: [
      residential_photo14,
      residential_photo14a,
      residential_photo14b,
      residential_photo14c,
    ],
    category: "Residential",
    title: "Project Title 14",
    desc: "Project description goes here",
  },
  {
    id: 15,
    photos: [residential_photo15, residential_photo15a, residential_photo15b],
    category: "Residential",
    title: "Project Title 15",
    desc: "Project description goes here",
  },
  {
    id: 16,
    photos: [residential_photo16, residential_photo16a, residential_photo16b],
    category: "Residential",
    title: "Project Title 16",
    desc: "Project description goes here",
  },
  {
    id: 17,
    photos: [
      residential_photo17,
      residential_photo17a,
      residential_photo17b,
      residential_photo17c,
    ],
    category: "Residential",
    title: "Project Title 17",
    desc: "Project description goes here",
  },
  {
    id: 18,
    photos: [residential_photo18, residential_photo18a, residential_photo18b],
    category: "Residential",
    title: "Project Title 18",
    desc: "Project description goes here",
  },
  {
    id: 19,
    photos: [
      residential_photo19,
      residential_photo19a,
      residential_photo19b,
      residential_photo19c,
      residential_photo19d,
    ],
    category: "Residential",
    title: "Project Title 19",
    desc: "Project description goes here",
  },
  {
    id: 20,
    photos: [residential_photo20],
    category: "Residential",
    title: "Project Title 20",
    desc: "Project description goes here",
  },
  {
    id: 21,
    photos: [residential_photo21a, residential_photo21b],
    category: "Residential",
    title: "Project Title 21",
    desc: "Project description goes here",
  },
  {
    id: 22,
    photos: [
      residential_photo22,
      residential_photo22a,
      residential_photo22b,
      residential_photo22c,
      residential_photo22d,
      residential_photo22e,
    ],
    category: "Residential",
    title: "Project Title 22",
    desc: "Project description goes here",
  },
  {
    id: 23,
    photos: [residential_photo23],
    category: "Residential",
    title: "Project Title 23",
    desc: "Project description goes here",
  },
];

const commercialGroups = [
  {
    id: 4,
    photos: [photo4],
    category: "Commercial",
    title: "Project Title 4",
    desc: "Project description goes here",
  },
  {
    id: 8,
    photos: [photo8, photo8b],
    category: "Commercial",
    title: "Project Title 8",
    desc: "Project description goes here",
  },
  {
    id: 16,
    photos: [photo16a, photo16b2],
    category: "Commercial",
    title: "Project Title 16",
    desc: "Project description goes here",
  },
  {
    id: 15,
    photos: [photo15, photo15a, photo15c],
    category: "Commercial",
    title: "Project Title 15",
    desc: "Project description goes here",
  },
  {
    id: 12,
    photos: [photo12],
    category: "Commercial",
    title: "Project Title 12",
    desc: "Project description goes here",
  },
  {
    id: 10,
    photos: [photo10],
    category: "Commercial",
    title: "Project Title 10",
    desc: "Project description goes here",
  },
  {
    id: 9,
    photos: [photo9, photo9a],
    category: "Commercial",
    title: "Project Title 9",
    desc: "Project description goes here",
  },
  {
    id: 3,
    photos: [photo3],
    category: "Commercial",
    title: "Project Title 3",
    desc: "Project description goes here",
  },
  {
    id: 1,
    photos: [photo1, photo1a, photo1b],
    category: "Commercial",
    title: "Project Title 1",
    desc: "Project description goes here",
  },
  {
    id: 2,
    photos: [photo2, photo2b],
    category: "Commercial",
    title: "Project Title 2",
    desc: "Project description goes here",
  },
  {
    id: 5,
    photos: [photo5, photo5a],
    category: "Commercial",
    title: "Project Title 5",
    desc: "Project description goes here",
  },
  {
    id: 6,
    photos: [photo6, photo6a],
    category: "Commercial",
    title: "Project Title 6",
    desc: "Project description goes here",
  },
  {
    id: 7,
    photos: [photo7, photo7b],
    category: "Commercial",
    title: "Project Title 7",
    desc: "Project description goes here",
  },
  {
    id: 11,
    photos: [photo11, photo11a],
    category: "Commercial",
    title: "Project Title 11",
    desc: "Project description goes here",
  },
  {
    id: 13,
    photos: [photo13, photo13a, photo13b, photo13d],
    category: "Commercial",
    title: "Project Title 13",
    desc: "Project description goes here",
  },
  {
    id: 14,
    photos: [photo14, photo14b],
    category: "Commercial",
    title: "Project Title 14",
    desc: "Project description goes here",
  },
  {
    id: 17,
    photos: [photo17, photo17b, photo17c],
    category: "Commercial",
    title: "Project Title 17",
    desc: "Project description goes here",
  },
  {
    id: 18,
    photos: [photo18, photo18b],
    category: "Commercial",
    title: "Project Title 18",
    desc: "Project description goes here",
  },
];

export function Portfolio() {
  const [isCommercial, setIsCommercial] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const scrollRef = useRef(null);

  const closePopup = () => {
    setSelectedGroup(null);
    setCurrentPhotoIndex(0);
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentPhotoIndex((prev) => prev + newDirection);
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 450;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <>
      <section id="portfolio" className="scroll-mt-20">
        <div className="container mx-auto bg-white/20 pt-20">
          <div className="flex items-center justify-center ">
            <p className="text-4xl md:text-6xl">Portfolio</p>
          </div>

          <div className="flex items-center justify-center pt-4">
            <p className="text-xl md:text-2xl">Browse our Recent Projects</p>
          </div>

          <div className="flex justify-center items-center pt-10">
            <div className="px-6 py-2 rounded-3xl">
              <button
                className={twMerge(
                  "px-6 md:py-3 md:px-8 md:text-lg py-2 rounded-3xl bg-white text-black",
                  isCommercial && "bg-blue-950 text-white"
                )}
                onClick={() => setIsCommercial(true)}
              >
                Commercial
              </button>

              <button
                className={twMerge(
                  "px-6 py-2 md:py-3 md:px-8 md:text-lg  rounded-3xl",
                  !isCommercial
                    ? "bg-blue-950 text-white"
                    : "bg-white text-black"
                )}
                onClick={() => setIsCommercial(false)}
              >
                Residential
              </button>
            </div>
          </div>

          <div className="pt-10 px-20 md:px-30 relative">
            {/* Left Navigation Button - Desktop Only */}
            <button
              onClick={() => scroll("left")}
              className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-black rounded-full p-4 shadow-lg transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Right Navigation Button - Desktop Only */}
            <button
              onClick={() => scroll("right")}
              className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-black rounded-full p-4 shadow-lg transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div ref={scrollRef} className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-4 md:gap-8 px-4">
                {(isCommercial ? commercialGroups : residentialGroups).map(
                  (group) => (
                    <motion.div
                      key={group.id}
                      className="flex-shrink-0 w-[300px] md:w-[400px] cursor-pointer"
                      onClick={() => setSelectedGroup(group)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
                        <Image
                          src={group.photos[0]}
                          alt={group.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 300px, 400px"
                          priority={group.id <= 3}
                        />
                      </div>
                      <div className="mt-3 space-y-1">
                        <p className="text-sm text-gray-500 uppercase tracking-wide">
                          {group.category}
                        </p>
                        <h3 className="text-xl font-semibold">{group.title}</h3>
                        <p className="text-sm text-gray-600">{group.desc}</p>
                      </div>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="pb-20"></div>
      </section>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedGroup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={closePopup}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closePopup}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 text-4xl font-light z-10"
              >
                ×
              </button>

              {/* Main Image */}
              <div className="relative w-full h-[70vh] bg-black rounded-lg overflow-hidden">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={currentPhotoIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={selectedGroup.photos[currentPhotoIndex]}
                      alt={`Photo ${currentPhotoIndex + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                {selectedGroup.photos.length > 1 && (
                  <>
                    {currentPhotoIndex > 0 && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => paginate(-1)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-3 transition-colors z-10"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </motion.button>
                    )}

                    {currentPhotoIndex < selectedGroup.photos.length - 1 && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => paginate(1)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-3 transition-colors z-10"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </motion.button>
                    )}
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {selectedGroup.photos.length > 1 && (
                <div className="flex gap-2 mt-4 justify-center overflow-x-auto">
                  {selectedGroup.photos.map((photo, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setDirection(index > currentPhotoIndex ? 1 : -1);
                        setCurrentPhotoIndex(index);
                      }}
                      className={twMerge(
                        "relative w-20 h-20 flex-shrink-0 rounded cursor-pointer overflow-hidden border-2 transition-all",
                        currentPhotoIndex === index
                          ? "border-blue-500"
                          : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={photo}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
