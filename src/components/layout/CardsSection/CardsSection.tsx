import type { HomeSection } from '../../../types/section';
import { HomeSectionCard } from '../../ui/HomeSectionCard';
import { SPACING } from '../../../constants/design-tokens';

interface HomeCardsSectionProps {
  sections: HomeSection[];
}

export const HomeCardsSection: React.FC<HomeCardsSectionProps> = ({
  sections,
}) => {
  const gridClasses = `
    grid grid-cols-1 sm:grid-cols-2 ${SPACING.cardGap}
    max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto
    w-full px-2 sm:px-4
  `;

  return (
    <main className={gridClasses}>
      {sections.map((section, index) => (
        <HomeSectionCard
          key={section.id}
          section={section}
          delay={index * 150}
        />
      ))}
    </main>
  );
};
