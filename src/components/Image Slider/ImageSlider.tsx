import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { course_img1 } from "@/constants/ImageExport";

export interface SlideData {
  id: number | string;
  discount: string;
  title: string;
  image?: string;
  backgroundColor: string;
}

interface ShopBannerData {
  description: string;
  id: number;
  imageUrl: string;
  redirectUrl: string;
  sortOrder: number;
}

type ImageSliderProps = {
  slides?: SlideData[] | ShopBannerData[] | string[];
  rounded?: boolean;
  height?: string;
  MdResponsiveheight?: string;
  dotBGColor?: string;
  autoPlayInterval?: number;
  datatype?: "BannerData[]" | "SlideData[]" | "String[]";
  defaultImage?: string;
  showNumberIndicator?: boolean;
  showArrows?: boolean;
};

const ImageSlider = ({
  slides = [],
  rounded = false,
  height = "h-50",
  MdResponsiveheight = "md:h-70",
  dotBGColor = "#6b7280",
  autoPlayInterval = 4000,
  datatype = "SlideData[]",
  defaultImage = course_img1,
  showNumberIndicator = false,
  showArrows = true,
}: ImageSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const totalSlides = slides?.length || 0;

  useEffect(() => {
    if (!isAutoPlaying || totalSlides === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides, autoPlayInterval]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const goToPrevious = () =>
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const responsiveClass = `${height} ${MdResponsiveheight}`;

  // ------------------------------
  // EMPTY SLIDE FALLBACK
  // ------------------------------
  if (totalSlides === 0) {
    return (
      <div
        className={`relative w-full overflow-hidden flex items-center justify-center bg-gray-100 ${responsiveClass}
        ${rounded ? "rounded-2xl" : ""}`}
      >
        <img
          src={defaultImage}
          alt="Default Slide"
          className="object-cover w-full h-full"
        />
      </div>
    );
  }

  // ------------------------------
  // MAIN SLIDER
  // ------------------------------
  return (
    <>
      <div
        className={`relative w-full overflow-hidden group ${responsiveClass} ${rounded ? "rounded-2xl" : ""
          }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Slide Container */}
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {datatype === "SlideData[]" &&
            (slides as SlideData[]).map((slide) => (
              <div
                key={slide.id}
                className={`min-w-full h-full ${slide.backgroundColor} flex items-center justify-between px-8 relative`}
              >
                <div className="flex flex-col justify-center text-left z-10">
                  <div className="text-5xl font-black text-gray-800 leading-none">
                    {slide.discount}
                  </div>
                  <div className="text-2xl font-bold text-gray-700 mt-1">
                    {slide.title}
                  </div>
                </div>

                <img
                  src={slide.image || defaultImage}
                  alt={slide.title || "Slide"}
                  className="w-40 h-40 object-cover rounded-lg shadow-lg z-10"
                />

                {/* Decorative Background */}
                <div className="absolute inset-0 opacity-10">
                  <div className="grid grid-cols-8 gap-4 h-full p-8">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-full aspect-square"
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

          {datatype === "BannerData[]" &&
            (slides as ShopBannerData[]).map((banner) => (
              <div
                key={banner.id}
                onClick={() =>
                  window.open(
                    banner.redirectUrl,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className="min-w-full h-full flex items-center justify-center bg-gray-200 cursor-pointer"
              >
                <img
                  src={banner.imageUrl || defaultImage}
                  alt="Banner"
                  className="object-cover w-full h-full"
                />
              </div>
            ))}

          {datatype === "String[]" &&
            (slides as string[]).map((url, index) => (
              <div
                key={index}
                className="min-w-full h-full flex items-center justify-center bg-gray-200"
              >
                <img
                  src={url || defaultImage}
                  alt="Slide"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>
            ))}
        </div>

        {/* Navigation Arrows */}
        {showArrows && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 max-md:opacity-100 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 max-md:opacity-100 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Dot Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-center space-x-2 z-10">
          {slides.map((_, index) => {
            const active = index === currentSlide;
            return (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                style={{
                  backgroundColor: active ? dotBGColor : "rgba(255, 255, 255, 0.5)",
                  width: active ? "2.5rem" : "0.6rem",
                  height: "0.6rem",
                  borderRadius: "9999px",
                  transition: "all 0.3s ease",
                  border: active ? "none" : "1px solid #fdfdfdff",
                }}
              />
            );
          })}
        </div>
      </div>


    </>
  );
};

export default ImageSlider;