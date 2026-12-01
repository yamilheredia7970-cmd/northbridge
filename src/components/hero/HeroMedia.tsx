import { useState } from 'react';
import type { HeroContentData } from '../../content/heroContent';
import { heroStyles } from './heroStyles';

interface HeroMediaProps {
  media: HeroContentData['media'];
}

export function HeroMedia({ media }: HeroMediaProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={heroStyles.mediaColumn}>
      <figure className={heroStyles.mediaFrame}>
        {!imageError ? (
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setImageError(true)}
            className={heroStyles.mediaImage}
          />
        ) : (
          <div className={heroStyles.mediaFallback} role="img" aria-label={media.alt}>
            <div className="w-9 h-[2px] bg-[#B69A72] mb-4" aria-hidden="true" />
            <p className="font-display text-2xl leading-snug text-[#FFFFFF]">
              Northbridge Business Consulting
            </p>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.14em] text-[#DCD8D0]">
              Financial Advisory · Business Strategy · Operational Efficiency
            </p>
          </div>
        )}
      </figure>
    </div>
  );
}
