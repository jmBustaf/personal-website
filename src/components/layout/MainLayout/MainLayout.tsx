import type { ReactNode } from 'react';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: ReactNode;
}

export const HomeMainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className={styles['mainContainer']}>
      {/* Main Container */}
      <div className={styles['contentWrapper']}>
        <div className={styles['innerContainer']}>{children}</div>
      </div>
    </div>
  );
};
