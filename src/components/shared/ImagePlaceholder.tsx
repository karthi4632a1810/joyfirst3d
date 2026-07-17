import Image from "next/image";
import { ImageIcon } from "lucide-react";

export default function ImagePlaceholder({
  label,
  src,
  alt,
  className = "",
  sizes,
}: {
  label: string;
  src?: string;
  alt?: string;
  className?: string;
  sizes?: string;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-bg-secondary to-bg-primary text-center ${className}`}
    >
      <ImageIcon className="text-ink-muted" size={28} strokeWidth={1.5} />
      <p className="max-w-[16rem] px-4 text-xs uppercase tracking-wider text-ink-muted">{label}</p>
    </div>
  );
}
