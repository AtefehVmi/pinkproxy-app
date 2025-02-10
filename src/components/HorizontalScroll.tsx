import { useEffect, useRef } from "react";

export default function HorizontalScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (!scrollContainerRef.current) return;
      if (event.deltaY !== 0) {
        event.preventDefault();
        scrollContainerRef.current.scrollLeft += event.deltaY;
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("wheel", handleWheel);
      }
    };
  }, []);

  return (
    <div
      ref={scrollContainerRef}
      className="overflow-x-auto whitespace-nowrap w-full"
    >
      <div className="inline-block w-fit h-full">{children}</div>
    </div>
  );
}
