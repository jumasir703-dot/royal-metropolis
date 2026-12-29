import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ImageSlot } from '@/src/config/schoolConfig';

interface SmartImageProps {
  slot: ImageSlot;
  slotName?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Resilient image component supporting object-cover framing, crisp tone polish,
 * lazy loading below the fold, and a gradient fallback if an asset is unavailable.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  slot,
  slotName = 'Royal Metropolis Academy',
  className = '',
  imgClassName = '',
  eager = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!slot.src || hasError) {
    return (
      <div
        role="img"
        aria-label={slot.alt}
        className={[
          'relative shrink-0 flex flex-col items-center justify-center overflow-hidden rm-gradient text-white p-6 text-center',
          className,
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.16),transparent_60%)]"
        />
        <ImageIcon className="w-7 h-7 opacity-80 mb-2 relative" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider opacity-90 relative">
          {slotName}
        </span>
      </div>
    );
  }

  return (
    <div className={['relative shrink-0 overflow-hidden bg-[#DDE1E5]', className].join(' ')}>
      <img
        src={slot.src}
        alt={slot.alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        style={{ objectPosition: slot.objectPosition || '50% 50%' }}
        className={[
          'w-full h-full object-cover contrast-[1.06] saturate-[1.06] brightness-[1.02]',
          imgClassName,
        ].join(' ')}
      />
    </div>
  );
};
