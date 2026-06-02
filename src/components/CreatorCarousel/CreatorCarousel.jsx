import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import CreatorCard from "./CreatorCard";
import { creators } from "./creatorData";

const CreatorCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === creators.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? creators.length - 1 : prev - 1
    );
  };

  const getPosition = (index) => {
    const diff =
      (index - activeIndex + creators.length) %
      creators.length;

    if (diff === 0) return "active";
    if (diff === 1) return "right1";
    if (diff === 2) return "right2";
    if (diff === creators.length - 1)
      return "left1";
    if (diff === creators.length - 2)
      return "left2";

    return "hidden";
  };

  return (
    <section className="py-10 md:py-16 bg-[#f8f8f8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h5 className="text-2xl md:text-4xl lg:text-5xl font-bold text-purple-800">
            Explore millions of creators
          </h5>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Whether you're looking for the best creator,
            explore talented professionals from various
            creative domains.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">

          <div className="carousel-container">
            {creators.map((creator, index) => (
              <CreatorCard
                key={creator.id}
                creator={creator}
                position={getPosition(index)}
                active={index === activeIndex}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-5 mt-12">

            <button
              onClick={prevSlide}
              className="
                w-12
                h-12
                rounded-full
                border
                border-gray-300
                bg-white
                flex
                items-center
                justify-center
                hover:shadow-lg
                hover:scale-105
                transition-all
              "
            >
              <ChevronLeft size={22} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {creators.map((_, index) => (
                <span
                  key={index}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${
                      index === activeIndex
                        ? "w-8 bg-purple-700"
                        : "w-2 bg-gray-300"
                    }
                  `}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="
                w-12
                h-12
                rounded-full
                bg-purple-700
                text-white
                flex
                items-center
                justify-center
                hover:shadow-lg
                hover:scale-105
                transition-all
              "
            >
              <ChevronRight size={22} />
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorCarousel;