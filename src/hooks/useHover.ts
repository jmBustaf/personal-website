import { useState, useCallback } from 'react';

interface UseHoverReturn {
  hoverProps: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
}

export const useHover = (
  onHoverChange?: (isHovered: boolean) => void
): UseHoverReturn => {
  const [, setIsHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    document.body.classList.add('hovered');
    onHoverChange?.(true);
  }, [onHoverChange]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    document.body.classList.remove('hovered');
    onHoverChange?.(false);
  }, [onHoverChange]);

  return {
    hoverProps: {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
  };
};
