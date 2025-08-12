import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideData {
  id: number;
  discount: string;
  title: string;
  image: string;
  backgroundColor: string;
}

type propsType = {
  rounded: boolean;
  height?:  'h-30' | 'h-40' | 'h-50' | 'h-80' | 'h-90';
}
const ImageSlider = ({ rounded, height="h-50" }: propsType) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Sample slide data - replace with your actual product data
  const slides: SlideData[] = [
    {
      id: 1,
      discount: "20%",
      title: "OFF",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&crop=center",
      backgroundColor: "bg-gradient-to-br from-orange-100 to-orange-200"
    },
    {
      id: 2,
      discount: "30%",
      title: "OFF",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop&crop=center",
      backgroundColor: "bg-gradient-to-br from-pink-100 to-pink-200"
    },
    {
      id: 3,
      discount: "15%",
      title: "OFF",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop&crop=center",
      backgroundColor: "bg-gradient-to-br from-purple-100 to-purple-200"
    },
    {
      id: 4,
      discount: "25%",
      title: "OFF",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=300&fit=crop&crop=center",
      backgroundColor: "bg-gradient-to-br from-blue-100 to-blue-200"
    },
    {
      id: 5,
      discount: "35%",
      title: "OFF",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=300&fit=crop&crop=center",
      backgroundColor: "bg-gradient-to-br from-green-100 to-green-200"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  return (
    <>
      <div 
        className={`relative w-full overflow-hidden shadow-2xl group ${height} ${rounded? 'rounded-2xl': ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Slide Container */}
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className={`min-w-full h-full ${slide.backgroundColor} flex items-center justify-between px-8 relative`}
            >
              {/* Left Content */}
              <div className="flex flex-col justify-center text-left z-10">
                <div className="text-5xl font-black text-gray-800 leading-none">
                  {slide.discount}
                </div>
                <div className="text-2xl font-bold text-gray-700 mt-1">
                  {slide.title}
                </div>
              </div>


              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-8 gap-4 h-full p-8">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-full aspect-square"></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft size={20} />
        </button>
        
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dot Navigation */}
      <div className="flex justify-center mt-6 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'bg-green-500 w-8 h-3'
                : 'bg-gray-300 hover:bg-gray-400 w-3 h-3'
            }`}
          />
        ))}
      </div>

    </>
  );
};

export default ImageSlider;