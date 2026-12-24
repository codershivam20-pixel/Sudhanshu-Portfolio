import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
  fallbackGradient?: string;
  priority?: boolean;
}

/**
 * Resilient image component with graceful CSS fallback so a broken image frame is never shown.
 */
export function SmartImage({
  src,
  alt,
  fallbackTitle,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackGradient = 'from-violet-900/50 via-slate-900 to-blue-900/50',
  priority = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${fallbackGradient} ${containerClassName}`}
    >
      {!hasError ? (
        <>
          {!isLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0d142b] to-slate-950"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`${className} transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-medium text-slate-200">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
