import { useState } from 'react';
import { HERO_CONTENT } from '../../content/heroContent';
import type { ActiveDestination } from './HeroActions';
import { HeroContent } from './HeroContent';
import { HeroDestinationDrawer } from './HeroDestinationDrawer';
import { HeroMedia } from './HeroMedia';
import { heroStyles } from './heroStyles';

export function HeroSection() {
  const [activeDestination, setActiveDestination] = useState<ActiveDestination>(null);

  return (
    <section
      aria-label="Northbridge Business Consulting Overview"
      className={heroStyles.section}
    >
      <div className={heroStyles.innerContainer}>
        <HeroContent
          content={HERO_CONTENT}
          onSelectDestination={setActiveDestination}
        />
        <HeroMedia media={HERO_CONTENT.media} />
      </div>

      <HeroDestinationDrawer
        destination={activeDestination}
        onClose={() => setActiveDestination(null)}
        onSwitchDestination={setActiveDestination}
      />
    </section>
  );
}
