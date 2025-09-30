import React, { memo, useMemo } from 'react';
import type { HomeSectionCardProps } from '../../../types/section';
import { useHover } from '../../../hooks/useHover';
import { SPACING } from '../../../constants/design-tokens';

export const HomeSectionCard: React.FC<HomeSectionCardProps> = memo(
  ({ section, delay = 0, onHover }) => {
    const { hoverProps } = useHover(onHover);

    const cardClasses = `
    group relative block w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg
    mx-auto
    transform transition-all duration-300 ease-out
    hover:scale-105 hover:-translate-y-2
    animate-slide-up
  `;

    const cardContentClasses = `
    rounded-2xl shadow-lg hover:shadow-2xl
    border-0
    ${SPACING.cardPadding}
    h-64 sm:h-80 md:h-96 lg:h-[28rem]
    transition-all duration-300 ease-out
    hover:bg-gray-100/80
    flex flex-col
    bg-cover bg-no-repeat
  `;

    const actionBarClasses = `
    absolute bottom-0 left-0 right-0 h-9 bg-white rounded-b-2xl 
    flex items-center justify-start px-4
  `;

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
        className={cardClasses}
        style={cardStyle}
        {...hoverProps}
      >
        <div className={cardContentClasses} style={backgroundStyle}>
          {/* Content - Empty for clean image display */}

          {/* Card Action Section */}
          <div className={actionBarClasses}>
            <span className='text-sm font-medium text-gray-600'>
              {section.actionText}
            </span>
          </div>
        </div>
      </a>
    );
  }
);

HomeSectionCard.displayName = 'HomeSectionCard';
