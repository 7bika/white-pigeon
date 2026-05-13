import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Show wordmark next to the wing */
  withWordmark?: boolean;
  /** Total height in px — width auto-scales */
  height?: number;
}

/**
 * White Pigeon brand mark — uses the official logo asset at /public/logo.webp.
 *
 * The WebP includes both the wing AND the wordmark, so we treat it as one image.
 * `withWordmark={false}` clips to just the wing portion via aspect-ratio overflow trick.
 */
export function Logo({ className, withWordmark = true, height = 28 }: LogoProps) {
  if (withWordmark) {
    // Full logo — natural aspect from the WebP is roughly 4.7:1 (wing + wordmark)
    return (
      <span className={cn("inline-flex items-center", className)} aria-label="White Pigeon">
        <Image
          src="/logo.webp"
          alt="White Pigeon"
          width={Math.round(height * 4.7)}
          height={height}
          priority
          className="object-contain"
        />
      </span>
    );
  }
  // Wing only — clip via square wrapper. The wing occupies ~the first 18% of the WebP width.
  return (
    <span
      className={cn("inline-block overflow-hidden", className)}
      style={{ width: height, height }}
      aria-label="White Pigeon"
    >
      <Image
        src="/logo.webp"
        alt=""
        width={Math.round(height * 4.7)}
        height={height}
        priority
        className="object-contain object-left"
        style={{ width: Math.round(height * 4.7), height }}
      />
    </span>
  );
}
