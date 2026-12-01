import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F4EA] to-[#D4EDE0] text-[#0B6E4F] p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-7 h-7 opacity-75 mb-1.5" />
        <span className="text-[11px] font-medium leading-tight line-clamp-2 max-w-[140px]">
          {alt}
        </span>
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
};

export const BunriFitLogo: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="12" fill="#0B6E4F" />
    <path
      d="M27.5 13.5C24.4 10.6 19.6 10.1 15.8 12.2C12.8 13.9 11 17.1 11 20.5C11 25.5 15 29.5 20 29.5C23.8 29.5 27.1 27.1 28.4 23.7"
      stroke="#E6F4EA"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M25.2 10.5L28.5 14L24 15.6"
      stroke="#A7F3D0"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 20.5C17.5 18.2 19.5 16.5 22.5 16.5C22.5 19.5 20.8 22 18.5 22.5C17.9 22.6 17.5 21.8 17.5 20.5Z"
      fill="#A7F3D0"
    />
  </svg>
);
