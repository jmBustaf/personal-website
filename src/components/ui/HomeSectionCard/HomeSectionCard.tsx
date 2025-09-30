import React, { memo, useMemo } from 'react';
import type { HomeSectionCardProps } from '../../../types/section';
import { useHover } from '../../../hooks/useHover';
import { SPACING } from '../../../constants/design-tokens';
import styles from './HomeSectionCard.module.css';

export const HomeSectionCard: React.FC<HomeSectionCardProps> = memo(
  ({ section, delay = 0 }) => {
    const { hoverProps } = useHover();

    const cardStyle = useMemo(
      () => ({
        animationDelay: `${delay}ms`,
      }),
      [delay]
    );

    const backgroundStyle = useMemo(
      () => ({
        backgroundImage: section.backgroundImage
          ? `url(${section.backgroundImage})`
          : undefined,
        backgroundColor: section.backgroundImage ? undefined : 'white',
        backgroundPosition: section.backgroundPosition || undefined,
      }),
      [section.backgroundImage, section.backgroundPosition]
    );

    return (
      <a
        href={section.href}
        className={`group ${styles['card']}`}
        style={cardStyle}
        {...hoverProps}
      >
        <div
          className={`${styles['cardContent']} ${SPACING.cardPadding}`}
          style={backgroundStyle}
        >
          {/* Content - Empty for clean image display */}

          {/* Card Action Section */}
          <div className={styles['actionBar']}>
            <span className={styles['actionText']}>{section.actionText}</span>
          </div>
        </div>
      </a>
    );
  }
);

HomeSectionCard.displayName = 'HomeSectionCard';
