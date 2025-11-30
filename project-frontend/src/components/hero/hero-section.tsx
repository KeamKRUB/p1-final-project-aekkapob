import React from "react";

export type HeroSectionProps = {
  img: string;                // url of the big image
  image_on_left?: boolean;    // true = image at left, false = image at right
  height?: number | string;   // e.g. 420 or "50vh"
  radius?: number;            // border-radius in px
  style?: React.CSSProperties;
  className?: string;
  children?: React.ReactNode; // content rendered opposite to the image
};

const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

const HeroSection: React.FC<HeroSectionProps> = ({
  img,
  image_on_left = true,
  height = 420,
  radius = 10,
  style,
  className,
  children,
}) => {
  const direction = image_on_left ? "row" : "row-reverse";

  return (
    <section
      className={className}
      style={{
        width: "100%",
        borderRadius: radius,
        overflow: "hidden",
        ...style,
      }}
      aria-label="Hero section"
    >
      <div
        style={{
          display: "flex",
          flexDirection: direction,
          minHeight: px(height),
          width: "100%",
        }}
      >
        {/* Image side */}
        <div style={{ flex: 1, position: "relative" }} aria-hidden>
          <img
            src={img}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Content side */}
        <div
          style={{
            flex: 1,
            position: "relative",
            color: "#fff",
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.92) 0%, rgba(140,0,22,1) 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            padding: 36,
          }}
        >
          <div style={{ width: "100%", maxWidth: 560 }}>
            {/* ...children provided by the page (title, text, button, etc.)... */}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

/*
Usage example:

<HeroSection img="/images/big_image.jpg" image_on_left={true}>
  <h1 style={{ fontSize: 40, margin: 0 }}>ซื้อบ้าน</h1>
  <p style={{ marginTop: 12 }}>
    ตามหาบ้านในฝันได้อย่างง่ายดาย เพราะเรามีโครงการให้เลือกมากกว่า 100+ โครงการ
  </p>
  <div style={{ marginTop: 24 }}>
    <Button isBackgroundWhite onClick={() => {}}>ซื้อเลย</Button>
  </div>
</HeroSection>
*/
