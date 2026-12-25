import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1A18] via-[#141413] to-[#0D0D0D] border border-white/10 text-[#9E988E] p-6 text-center ${className}`}
      >
        <Scissors className="w-7 h-7 text-[#C89B54] mb-3 stroke-[1.5]" aria-hidden="true" />
        <p className="font-display text-lg text-[#F4F1EA]">
          {fallbackTitle || 'KÖL Barber'}
        </p>
        <p className="text-xs text-[#9E988E] mt-1 max-w-[24ch]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
