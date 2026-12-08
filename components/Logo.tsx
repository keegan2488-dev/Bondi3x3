type MarkProps = {
  alt?: string;
  className?: string;
};

export function Wordmark({ alt = "PERTH SWELL", className = "" }: MarkProps) {
  return (
    <img
      className={className ? `brand-wordmark ${className}` : "brand-wordmark"}
      src="/brand/wordmark.svg"
      alt={alt}
      width={854}
      height={518}
    />
  );
}

export function Badge({ alt = "", className = "" }: MarkProps) {
  return (
    <img
      className={className ? `brand-badge ${className}` : "brand-badge"}
      src="/brand/badge.svg"
      alt={alt}
      width={846}
      height={858}
    />
  );
}
