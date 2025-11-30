"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/card/card";

type CardItem = {
  cardText: string;
  imageId?: number | string;
  cardLink?: string;
};

type HighlightSectionProps = {
  locations: string[];
  ctaText?: string;
  cardImage?: string;
  className?: string;
  onCtaClick?: () => void;
  images?: string[]; // optional per-card images matching locations order (urls)
  imageIds?: (number | string)[]; // optional image ids matching locations order
  cards?: CardItem[]; // preferred input: list of cards with text, imageId, and link
};

export default function HighlightSection({
  locations,
  ctaText = "ทำเลทั้งหมด",
  cardImage = "/images/kaset.jpg",
  className = "",
  images,
  imageIds,
  cards,
}: HighlightSectionProps) {
  const router = useRouter();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRatio(max > 0 ? el.scrollLeft / max : 0);
  };

  useEffect(() => {
    // initialize and keep in sync on resize
    handleScroll();
    const onResize = () => handleScroll();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
     
  }, []);

  useEffect(() => {
    // move indicator without causing a re-render
    const track = trackRef.current;
    const knob = knobRef.current;
    if (!track || !knob) return;
    const x = (track.clientWidth - knob.clientWidth) * ratio;
    knob.style.transform = `translateX(${x}px)`;
  }, [ratio]);

  return (
    <div className={className}>
      {/* Horizontal scroll with snap & hover expansion */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex gap-6 overflow-x-auto overflow-y-visible snap-x snap-mandatory scroll-smooth pb-4 -mx-6 px-12 pt-6"
      >
        {/* CTA card */}
        <div className="group relative snap-start shrink-0 w-64 sm:w-72">
          <div className="h-64 transition-transform duration-300 will-change-transform group-hover:scale-110">
            <Card variant="cta" ctaText={ctaText} onClick={
              () => {
                router.push("/user/house-viewing");
              }
            } />
          </div>
        </div>

        {(cards && cards.length > 0 ? cards : locations.map((l, i) => ({ cardText: l, imageId: imageIds?.[i], cardLink: undefined })) ).map((card, i) => (
          <div
            key={i}
            className="group relative snap-start shrink-0 w-64 sm:w-72 hover:z-10"
          >
            <div className="h-64 transition-transform duration-300 will-change-transform group-hover:scale-110">
              <Card
                variant="label"
                title={card.cardText}
                imageId={card.imageId}
                backgroundImage={images?.[i] ?? cardImage}
                onClick={() => {
                  if (card.cardLink) {
                    router.push(card.cardLink);
                  }
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Slider indicator driven by scroll position */}
      <div className="mx-auto w-full pt-4 md:w-2/3">
        <div ref={trackRef} className="relative h-1.5 rounded-full bg-neutral-200 overflow-hidden">
          <div
            ref={knobRef}
            className="absolute top-0 left-0 h-1.5 w-36 md:w-52 rounded-full bg-[#8B0A1A]"
          />
        </div>
      </div>
    </div>
  );
}
