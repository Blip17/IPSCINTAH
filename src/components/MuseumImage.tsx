import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface MuseumImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  priority?: boolean;
}

export const MuseumImage: React.FC<MuseumImageProps> = ({
  src,
  alt,
  className = 'w-full h-64 object-cover',
  caption,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-[#102A43] border border-[#D6A84F]/25 flex flex-col items-center justify-center p-6 text-center`}
      >
        <Compass className="w-8 h-8 text-[#D6A84F] mb-2" aria-hidden="true" />
        <span className="font-serif text-sm text-[#F8F5EE]">{caption ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
