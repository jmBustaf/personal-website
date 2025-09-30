import { renderHook, act } from '@testing-library/react';
import { useHover } from '../useHover';

describe('useHover', () => {
  beforeEach(() => {
    // Limpiar clases del body antes de cada test
    document.body.className = '';
  });

  it('should add hovered class to body on mouse enter', () => {
    const { result } = renderHook(() => useHover());

    act(() => {
      result.current.hoverProps.onMouseEnter();
    });

    expect(document.body.classList.contains('hovered')).toBe(true);
  });

  it('should remove hovered class from body on mouse leave', () => {
    const { result } = renderHook(() => useHover());

    // Primero agregar la clase
    act(() => {
      result.current.hoverProps.onMouseEnter();
    });

    expect(document.body.classList.contains('hovered')).toBe(true);

    // Luego removerla
    act(() => {
      result.current.hoverProps.onMouseLeave();
    });

    expect(document.body.classList.contains('hovered')).toBe(false);
  });

  it('should call onHoverChange callback when provided', () => {
    const onHoverChange = jest.fn();
    const { result } = renderHook(() => useHover(onHoverChange));

    act(() => {
      result.current.hoverProps.onMouseEnter();
    });

    expect(onHoverChange).toHaveBeenCalledWith(true);

    act(() => {
      result.current.hoverProps.onMouseLeave();
    });

    expect(onHoverChange).toHaveBeenCalledWith(false);
  });

  it('should work without onHoverChange callback', () => {
    const { result } = renderHook(() => useHover());

    expect(() => {
      act(() => {
        result.current.hoverProps.onMouseEnter();
      });
    }).not.toThrow();

    expect(() => {
      act(() => {
        result.current.hoverProps.onMouseLeave();
      });
    }).not.toThrow();
  });
});
