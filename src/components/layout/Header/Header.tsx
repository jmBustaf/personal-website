import { TYPOGRAPHY, SPACING } from '../../../constants/design-tokens';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export const HomeHeader: React.FC<HeaderProps> = ({ title, subtitle }) => {
  const titleClasses = `
    text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 
    font-bold text-gray-900 mb-3 sm:mb-4
    leading-tight px-2
  `;

  const subtitleClasses = `
    text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 
    max-w-xs sm:max-w-lg md:max-w-2xl mx-auto
    leading-relaxed px-2
  `;

  return (
    <header className={`text-center ${SPACING.headerMargin} animate-fade-in`}>
      <h1 className={titleClasses} style={{ fontFamily: TYPOGRAPHY.heading }}>
        {title}
      </h1>
      <p className={subtitleClasses}>{subtitle}</p>
    </header>
  );
};
