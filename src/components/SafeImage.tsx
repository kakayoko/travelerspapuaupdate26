import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', priority = false, fallbackTitle }: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#123B67] via-[#1687C9] to-[#0F2F52] text-white p-6 text-center ${className}`}
      >
        <Compass className="w-8 h-8 opacity-80 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide opacity-90 line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
