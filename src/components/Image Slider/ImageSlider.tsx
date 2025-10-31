import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { course_img } from "@/constants/ImageExport";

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
  dotBGColor?: string;
  autoPlayInterval?: number;
  datatype?: "BannerData[]" | "SlideData[]" | "String[]";
  defaultImage?: string;
};

const ImageSlider = ({
  slides = [],
  rounded = false,
  height = "h-50",
  dotBGColor = "#6b7280",
  autoPlayInterval = 4000,
  datatype = "SlideData[]",
  defaultImage = course_img,
}: ImageSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length, autoPlayInterval]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const goToPrevious = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  // ✅ If slides array is empty, show just the default image
  if (!slides || slides.length === 0) {
    return (
      <div
        className={`relative w-full overflow-hidden flex items-center justify-center bg-gray-100 ${height} ${
          rounded ? "rounded-2xl" : ""
        }`}
      >
        <img
          src={defaultImage}
          alt="Default Slide"
          className="object-cover w-full h-full"
        />

        {/* Dot Navigation */}
        <div className="flex justify-center mt-6 space-x-2">
          {slides.map((_, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                style={{
                  backgroundColor: isActive ? dotBGColor : "#d1d5db",
                  width: isActive ? "3rem" : "0.75rem",
                  height: "0.75rem",
                  borderRadius: "9999px",
                  transition: "all 0.3s ease",
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`relative w-full overflow-hidden group ${height} ${
          rounded ? "rounded-2xl" : ""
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
            (slides as ShopBannerData[]).map((shopData) => (
              <div
                key={shopData.id}
                className="min-w-full h-full flex items-center justify-center bg-gray-200 cursor-pointer"
                onClick={() =>
                  window.open(
                    shopData.redirectUrl,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <img
                  src={shopData.imageUrl || defaultImage}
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
                  alt="Banner"
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
        </div>

        {/* Navigation Arrows */}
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
      </div>

      {/* Dot Navigation */}
      <div className="flex justify-center mt-6 space-x-2">
        {slides.map((_, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              style={{
                backgroundColor: isActive ? dotBGColor : "#d1d5db",
                width: isActive ? "3rem" : "0.75rem",
                height: "0.75rem",
                borderRadius: "9999px",
                transition: "all 0.3s ease",
              }}
            />
          );
        })}
      </div>
    </>
  );
};

export default ImageSlider;
