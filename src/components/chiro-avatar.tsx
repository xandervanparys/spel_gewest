import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  imageUrl: string | null;
  size?: number;
  className?: string;
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ChiroAvatar({ name, imageUrl, size = 56, className }: Props) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-foefel-cream ring-2 ring-foefel-red/15",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes={`${size}px`}
          className="object-cover"
          unoptimized
        />
      ) : (
        <span
          className="absolute inset-0 grid place-items-center font-display font-black text-foefel-red"
          style={{ fontSize: size * 0.42 }}
        >
          {initials(name) || "?"}
        </span>
      )}
    </div>
  );
}
