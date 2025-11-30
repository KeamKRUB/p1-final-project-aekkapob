import React, { useMemo, useState } from "react";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888"
export type AppImageProps = {
  id: number | string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  baseUrl?: string; // e.g. http://localhost:8888
  pathPrefix?: string; // e.g. /images
  fallbackSrc?: string; // optional fallback when image fails
  loading?: "eager" | "lazy";
  draggable?: boolean;
};

// Simple image-by-id component building src like `${baseUrl}${pathPrefix}/${id}`
const Image: React.FC<AppImageProps> = ({
  id,
  alt = "",
  className,
  style,
  baseUrl = API_BASE_URL,
  pathPrefix = "/images",
  fallbackSrc,
  loading = "lazy",
  draggable = false,
}) => {
  const [errored, setErrored] = useState(false);

  const src = useMemo(() => {
    if (errored && fallbackSrc) return fallbackSrc;
    const safeId = String(id).replace(/^\/+/, "");
    return `${baseUrl}${pathPrefix}/${safeId}`;
  }, [baseUrl, pathPrefix, id, errored, fallbackSrc]);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      draggable={draggable}
      onError={() => setErrored(true)}
    />
  );
};

export default Image;
