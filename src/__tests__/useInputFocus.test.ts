import { renderHook, act } from '@testing-library/react';
import { useInputFocus } from '../hooks/useInputFocus';

describe('useInputFocus', () => {
  it('initializes with empty string', () => {
    const { result } = renderHook(() => useInputFocus());
    expect(result.current.value).toBe('');
  });

  it('updates value via setValue', () => {
    const { result } = renderHook(() => useInputFocus());
    act(() => { result.current.setValue('hello'); });
    expect(result.current.value).toBe('hello');
  });

  it('exposes a ref object with a current property', () => {
    const { result } = renderHook(() => useInputFocus());
    expect(result.current.inputRef).toBeDefined();
    expect(result.current.inputRef).toHaveProperty('current');
  });

  it('tracks render count via ref (does not reset on re-render)', () => {
    const { result, rerender } = renderHook(() => useInputFocus());
    const initialCount = result.current.renderCount;
    rerender();
    expect(result.current.renderCount).toBeGreaterThan(initialCount);
  });
});
