import type { MouseEvent } from 'react';
import type { HeroActionItem } from '../../content/heroContent';
import { heroStyles } from './heroStyles';

export type ActiveDestination = 'services' | 'contact' | null;

interface HeroActionsProps {
  primary: HeroActionItem;
  secondary: HeroActionItem;
  onSelectDestination: (destination: Exclude<ActiveDestination, null>) => void;
}

export function HeroActions({
  primary,
  secondary,
  onSelectDestination,
}: HeroActionsProps) {
  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    destination: Exclude<ActiveDestination, null>,
  ) => {
    event.preventDefault();
    onSelectDestination(destination);
  };

  return (
    <div className={heroStyles.actionsGroup}>
      <a
        href={primary.href}
        onClick={(e) => handleClick(e, 'services')}
        className={heroStyles.primaryAction}
      >
        {primary.label}
      </a>
      <a
        href={secondary.href}
        onClick={(e) => handleClick(e, 'contact')}
        className={heroStyles.secondaryAction}
      >
        {secondary.label}
      </a>
    </div>
  );
}
