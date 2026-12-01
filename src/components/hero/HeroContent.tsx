import type { HeroContentData } from '../../content/heroContent';
import { HeroActions, type ActiveDestination } from './HeroActions';
import { heroStyles } from './heroStyles';

interface HeroContentProps {
  content: HeroContentData;
  onSelectDestination: (destination: Exclude<ActiveDestination, null>) => void;
}

export function HeroContent({ content, onSelectDestination }: HeroContentProps) {
  return (
    <div className={heroStyles.contentColumn}>
      <div className={heroStyles.accentRule} aria-hidden="true" />
      <p className={heroStyles.eyebrow}>{content.eyebrow}</p>
      <h1 className={heroStyles.headline}>{content.headline}</h1>
      <p className={heroStyles.description}>{content.description}</p>
      <HeroActions
        primary={content.actions.primary}
        secondary={content.actions.secondary}
        onSelectDestination={onSelectDestination}
      />
      <div className={heroStyles.pillarDivider} aria-hidden="true" />
      <p className={heroStyles.supportingLabel}>{content.supportingLabel}</p>
    </div>
  );
}
