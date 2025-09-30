export const TYPOGRAPHY = {
  heading: 'Inter, system-ui, sans-serif',
  body: 'Manrope, system-ui, sans-serif',
} as const;

export const BREAKPOINTS = {
  xs: 'max-w-xs',
  sm: 'sm:max-w-sm',
  md: 'md:max-w-md',
  lg: 'lg:max-w-lg',
  xl: 'xl:max-w-xl',
} as const;

export const SPACING = {
  cardPadding: 'p-3 sm:p-4 md:p-6 lg:p-8',
  cardGap: 'gap-3 sm:gap-4 md:gap-6 lg:gap-8',
  headerMargin: 'mb-6 sm:mb-8 md:mb-10',
} as const;
