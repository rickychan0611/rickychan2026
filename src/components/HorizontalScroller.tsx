import React, { useRef, useEffect, useState, useCallback } from "react";

interface HorizontalScrollerProps {
  title: string;
  description: string;
  dragIcon?: boolean;
  images: string[]; // Array of image URLs to display
  autoScrollSpeed?: number; // Pixels per second for auto-scrolling (default: 30)
  imageHeight?: string; // Tailwind height class for images (default: 'h-64')
  imageWidth?: string; // Tailwind width class for images (default: 'w-auto')
  imagePadding?: string; // Tailwind padding class for images (default: 'p-2')
}

const HorizontalScroller: React.FC<HorizontalScrollerProps> = ({
  images,
  dragIcon,
  autoScrollSpeed = 100,
  imageHeight = "h-[450px] lg:h-[700px]",
  imageWidth = "w-auto",
  imagePadding = "p-0",
  title,
  description,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const resumeTimeoutId = useRef<number | null>(null);
  const [showDragHint, setShowDragHint] = useState(false);

  const startAutoScroll = useCallback(() => {
    stopAutoScroll();

    const animate = (time: number) => {
      if (lastTimeRef.current !== null && scrollerRef.current) {
        const deltaTime = time - lastTimeRef.current;
        const scroller = scrollerRef.current;
        const contentWidth = scroller.scrollWidth / 2;

        let nextScroll =
          scroller.scrollLeft + (autoScrollSpeed * deltaTime) / 1000;

        if (nextScroll >= contentWidth) {
          nextScroll -= contentWidth;
        }
        scroller.scrollLeft = nextScroll;
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
  }, [autoScrollSpeed]);

  const stopAutoScroll = useCallback(() => {
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
      requestRef.current = null;
    }
    lastTimeRef.current = null;
    if (resumeTimeoutId.current) {
      clearTimeout(resumeTimeoutId.current);
    }
  }, []);

  const handleMouseDown = useCallback(
    (e: MouseEvent | TouchEvent) => {
      stopAutoScroll();
      setShowDragHint(false);
      setIsDragging(true);
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      setStartX(clientX);
      setScrollLeft(scrollerRef.current?.scrollLeft || 0);
      if (scrollerRef.current) {
        scrollerRef.current.style.cursor = "grabbing";
      }
    },
    [stopAutoScroll]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !scrollerRef.current) return;
      e.preventDefault();

      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const walk = clientX - startX;
      let targetScrollLeft = scrollLeft - walk;

      const scroller = scrollerRef.current;
      const contentWidth = scroller.scrollWidth / 2;

      // Infinite scroll wrap-around logic
      if (targetScrollLeft < 0) {
        targetScrollLeft = contentWidth + targetScrollLeft;
        setStartX(clientX);
        setScrollLeft(targetScrollLeft);
      } else if (targetScrollLeft >= contentWidth) {
        targetScrollLeft = targetScrollLeft - contentWidth;
        setStartX(clientX);
        setScrollLeft(targetScrollLeft);
      }

      scroller.scrollLeft = targetScrollLeft;
    },
    [isDragging, startX, scrollLeft]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      if (scrollerRef.current) {
        scrollerRef.current.style.cursor = "grab";
      }
      resumeTimeoutId.current = window.setTimeout(() => {
        startAutoScroll();
      }, 10000);
    }
  }, [isDragging, startAutoScroll]);

  // React event handlers for JSX
  const handleReactMouseDown = useCallback(
    (e: React.MouseEvent) => {
      handleMouseDown(e.nativeEvent);
    },
    [handleMouseDown]
  );

  const handleReactTouchStart = useCallback(
    (e: React.TouchEvent) => {
      handleMouseDown(e.nativeEvent);
    },
    [handleMouseDown]
  );

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll, stopAutoScroll]);

  useEffect(() => {
    let timeoutId: number;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowDragHint(true);
          timeoutId = window.setTimeout(() => {
            setShowDragHint(false);
          }, 20000);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (scrollerRef.current) {
      observer.observe(scrollerRef.current);
    }

    return () => {
      observer.disconnect();
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleMouseUpGlobal = () => handleMouseUp();
    const handleMouseMoveGlobal = (e: MouseEvent | TouchEvent) => handleMouseMove(e);

    scroller.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMoveGlobal);
    window.addEventListener("mouseup", handleMouseUpGlobal);
    scroller.addEventListener("touchstart", handleMouseDown);
    window.addEventListener("touchmove", handleMouseMoveGlobal);
    window.addEventListener("touchend", handleMouseUpGlobal);

    return () => {
      scroller.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMoveGlobal);
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      scroller.removeEventListener("touchstart", handleMouseDown);
      window.removeEventListener("touchmove", handleMouseMoveGlobal);
      window.removeEventListener("touchend", handleMouseUpGlobal);
    };
  }, [handleMouseDown, handleMouseMove, handleMouseUp]);

  const duplicatedImages = [...images, ...images];

  return (
    <div className="mt-20">
      <div className="mx-6 text-3xl mt-10 font-bold">
        <span className="text-[#f05122]">//</span> {title}
      </div>
      <div className="mx-6 text-xl mb-6 text-gray-500 mt-2">{description}</div>
      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex overflow-hidden cursor-grab"
          style={{ scrollbarWidth: "none" }}
          onMouseDown={handleReactMouseDown}
          onTouchStart={handleReactTouchStart}
        >
          {duplicatedImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Scroller image ${index + 1}`}
              draggable="false"
              className={`${imageHeight} ${imageWidth} ${imagePadding} shrink-0 object-cover max-w-none`}
            />
          ))}
        </div>
        {dragIcon && showDragHint && (
          <img
            src="/drag.png"
            alt="Drag"
            className="absolute bottom-8 left-8 z-50 w-12 h-12 animate-rainbow pointer-events-none opacity-80"
          />
        )}
      </div>
    </div>
  );
};

export default HorizontalScroller;
