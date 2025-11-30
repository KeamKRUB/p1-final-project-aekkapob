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
  images?: string[];
  imageIds?: (number | string)[];
  cards?: CardItem[];
};

function useScrollIndicator(scrollerRef: React.RefObject<HTMLDivElement | null>) {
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
    handleScroll();
    const onResize = () => handleScroll();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const knob = knobRef.current;
    if (!track || !knob) return;
    const x = (track.clientWidth - knob.clientWidth) * ratio;
    knob.style.transform = `translateX(${x}px)`;
  }, [ratio]);

  return { trackRef, knobRef, handleScroll };
}

function CardWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative snap-start shrink-0 w-64 sm:w-72 hover:z-10">
      <div className="h-64 transition-transform duration-300 will-change-transform group-hover:scale-110">
        {children}
      </div>
    </div>
  );
}

export default function HighlightSection({
  locations,
  ctaText = "ทำเลทั้งหมด",
  cardImage = "/images/kaset.jpg",
  className = "",
  onCtaClick,
  images,
  imageIds,
  cards,
}: HighlightSectionProps) {
  const router = useRouter();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const { trackRef, knobRef, handleScroll } = useScrollIndicator(scrollerRef);

  const cardItems =
    cards && cards.length > 0
      ? cards
      : locations.map((l, i) => ({
          cardText: l,
          imageId: imageIds?.[i],
          cardLink: undefined,
        }));

  return (
    <div className={className}>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex gap-6 overflow-x-auto overflow-y-visible snap-x snap-mandatory scroll-smooth pb-4 -mx-6 px-12 pt-6"
      >
        <CardWrapper>
          <Card variant="cta" ctaText={ctaText} onClick={onCtaClick} />
        </CardWrapper>

        {cardItems.map((card, i) => (
          <CardWrapper key={i}>
            <Card
              variant="label"
              title={card.cardText}
              imageId={card.imageId}
              backgroundImage={images?.[i] ?? cardImage}
              onClick={() => card.cardLink && router.push(card.cardLink)}
            />
          </CardWrapper>
        ))}
      </div>

      <div className="mx-auto w-full pt-4 md:w-2/3">
        <div
          ref={trackRef}
          className="relative h-1.5 rounded-full bg-neutral-200 overflow-hidden"
        >
          <div
            ref={knobRef}
            className="absolute top-0 left-0 h-1.5 w-36 md:w-52 rounded-full bg-[#8B0A1A]"
          />
        </div>
      </div>
    </div>
  );
}
