import {useState} from 'react';
import {ImageIcon} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Visual Showcase',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1ECFA] via-[#FFF8ED] to-[#E6DDF5] text-[#5A5568] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center mb-3 border border-[#D6C19A]/40">
          <ImageIcon className="w-5 h-5 text-[#8C7040]" aria-hidden="true" />
        </div>
        <p className="font-editorial text-xl text-[#292633]">{fallbackTitle}</p>
        <p className="text-xs text-[#5A5568] mt-1">Image preview unavailable</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F1ECFA]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#FFF8ED] via-[#F1ECFA] to-[#E6DDF5]"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
