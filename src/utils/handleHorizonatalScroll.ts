import { type RefObject } from "react";

export const handleHorizontalScroll = (
  ref: RefObject<HTMLDivElement | null>
) => {
  const handleWheelScroll = (e: WheelEvent) => {
    if (ref.current) {
      e.preventDefault();
      ref.current.scrollLeft += e.deltaY;
    }
  };

  let touchStartX = 0;
  let touchScrollLeft = 0;

  const handleTouchStart = (e: TouchEvent) => {
    if (ref.current) {
      touchStartX = e.touches[0].clientX;
      touchScrollLeft = ref.current.scrollLeft;
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (ref.current) {
      const touchX = e.touches[0].clientX;
      const deltaX = touchStartX - touchX;
      ref.current.scrollLeft = touchScrollLeft + deltaX;
    }
  };

  return {
    attach: () => {
      if (ref.current) {
        ref.current.addEventListener("wheel", handleWheelScroll, {
          passive: false,
        });
        ref.current.addEventListener("touchstart", handleTouchStart, {
          passive: true,
        });
        ref.current.addEventListener("touchmove", handleTouchMove, {
          passive: true,
        });
      }
    },
    detach: () => {
      if (ref.current) {
        ref.current.removeEventListener("wheel", handleWheelScroll);
        ref.current.removeEventListener("touchstart", handleTouchStart);
        ref.current.removeEventListener("touchmove", handleTouchMove);
      }
    },
  };
};
