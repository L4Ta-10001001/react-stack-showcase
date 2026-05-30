import { useRef, useState } from 'react';

/**
 * Demonstrates useRef:
 * - inputRef: direct DOM access (focus without re-render)
 * - renderCount: a value that persists across renders but doesn't trigger them
 */
export function useInputFocus() {
  const inputRef = useRef<HTMLInputElement>(null);
  const renderCount = useRef(0);
  const [value, setValue] = useState('');

  // Mutating a ref does NOT cause a re-render
  renderCount.current += 1;

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return { inputRef, value, setValue, focusInput, renderCount: renderCount.current };
}
