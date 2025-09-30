import { TYPOGRAPHY, SPACING } from '../../../constants/design-tokens';
import styles from './Header.module.css';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export const HomeHeader: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header
      className={`${styles['header']} ${SPACING.headerMargin} animate-fade-in`}
    >
      <h1
        className={styles['title']}
        style={{ fontFamily: TYPOGRAPHY.heading }}
      >
        {title}
      </h1>
      <p className={styles['subtitle']}>{subtitle}</p>
    </header>
  );
};
