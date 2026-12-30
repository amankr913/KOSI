import { cn, getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import type { FlavourProduct } from "@/data/products";

interface ProductImageProps {
  product: FlavourProduct;
  sizes: string;
  alt?: string;
  ariaHidden?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
  onError?: () => void;
}

/**
 * Renders a product jar/pouch optically centered and cropped to its real
 * opaque bounds so inconsistent source padding and corner watermarks do not
 * push jars off-center inside arches, cards, or modals.
 */
export function ProductImage({
  product,
  sizes,
  alt,
  ariaHidden,
  loading = "lazy",
  className,
  onError,
}: ProductImageProps) {
  const crop = product.opticalCrop;

  if (!crop) {
    return (
      <img
        src={getWebpSrc(product.image)}
        srcSet={getWebpSrcSet(product.image)}
        sizes={sizes}
        width={product.imageWidth}
        height={product.imageHeight}
        alt={ariaHidden ? "" : (alt ?? `POKHAR Roasted Makhana — ${product.name}`)}
        aria-hidden={ariaHidden || undefined}
        loading={loading}
        decoding="async"
        onError={onError}
        className={cn("h-full w-auto max-w-full object-contain", className)}
      />
    );
  }

  return (
    <div
      style={{ aspectRatio: crop.aspectRatio }}
      className={cn("relative h-full max-h-full max-w-full overflow-hidden", className)}
    >
      <img
        src={getWebpSrc(product.image)}
        srcSet={getWebpSrcSet(product.image)}
        sizes={sizes}
        width={product.imageWidth}
        height={product.imageHeight}
        alt={ariaHidden ? "" : (alt ?? `POKHAR Roasted Makhana — ${product.name}`)}
        aria-hidden={ariaHidden || undefined}
        loading={loading}
        decoding="async"
        onError={onError}
        style={{
          width: `${crop.widthPct}%`,
          left: `${crop.leftPct}%`,
        }}
        className="absolute top-0 h-full max-w-none select-none pointer-events-none"
      />
    </div>
  );
}
