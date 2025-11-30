import React from "react";
import AppImage from "../image";
import Button from "../button";

type CardVariant = "cta" | "label";

export type CardProps = {
    variant: CardVariant;
    backgroundImage?: string; // url
    imageId?: number | string; // server image id
    title?: string; // for "label"
    ctaText?: string; // for "cta"
    onClick?: () => void;
    width?: number | string;
    height?: number | string;
    radius?: number;
};

const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

const baseBg = "#e5caca"; // soft pink like the reference
const _ctaBg = "#8c0016";  // deep maroon

const Card: React.FC<CardProps> = ({
    variant,
    backgroundImage,
    imageId,
    title = "เกษตรศาสตร์",
    ctaText = "ทำเลทั้งหมด",
    onClick = () => {},
    width = 260,
    height = 260,
    radius = 6,
}) => {
    const containerStyle: React.CSSProperties = {
        position: "relative",
        width: px(width),
        height: px(height),
        borderRadius: radius,
        overflow: "hidden",
        backgroundColor: baseBg,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.06) inset",
        cursor: "pointer",
        userSelect: "none",
        transition: "transform 0.2s ease-in-out",
    };

    const hoverStyle: React.CSSProperties = {
        transform: "scale(1.005)",
    };

    return (
        <div
            style={containerStyle}
            onClick={onClick}
            role={"button"}
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onClick();
                }
            }}
            onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, hoverStyle);
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
            }}
        >
            {imageId !== undefined && (
                <AppImage
                    id={imageId}
                    alt={typeof title === "string" ? title : ""}
                    className="absolute inset-0 w-full h-full object-cover"
                    // keep inline style for non-tailwind consumers as well
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    fallbackSrc={backgroundImage}
                />
            )}
            {variant === "label" && (
                <>
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            left: 20,
                            bottom: 18,
                            color: "#fff",
                            fontSize: 22,
                            fontWeight: 500,
                            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                            letterSpacing: 0.2,
                        }}
                    >
                        {title}
                    </div>
                </>
            )}

            {variant === "cta" && (
                <div
                    style={{
                        position: "absolute",
                        left: "50%",
                        bottom: 20,
                        transform: "translateX(-50%)",
                    }}
                >
                    <Button
                        isBackgroundWhite={true}
                        onClick={onClick}
                    >
                        {ctaText}
                    </Button>
                </div>
            )}
        </div>
    );
};

export default Card;

/*
Usage:

<Card variant="cta" ctaText="ทำเลทั้งหมด" onClick={() => {}} />

<Card
    variant="label"
    title="เกษตรศาสตร์"
    backgroundImage="/images/kaset.jpg"
/>
*/