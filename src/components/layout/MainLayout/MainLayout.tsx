import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

export const HomeMainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className='min-h-screen bg-white transition-colors duration-300 group overflow-x-hidden'>
      {/* Main Container */}
      <div className='container mx-auto px-4 min-h-screen flex flex-col justify-center'>
        <div className='max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto w-full'>
          {children}
        </div>
      </div>
    </div>
  );
};
