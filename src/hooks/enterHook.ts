import { useEffect } from 'react';

interface UseEnterKeyProps {
  selector?: string;
  enabled?: boolean;
}

export const useEnterKey = ({ selector="#submit", enabled = true }: UseEnterKeyProps={}) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault(); // Prevent default Enter behavior
        const element = document.querySelector(selector) as HTMLElement;
        if (element && !element.hasAttribute('disabled')) {
          element.click();
        }
      }
    };

    // Use keydown instead of keypress for better cross-browser compatibility
    document.addEventListener('keydown', handleKeyPress);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [selector, enabled]);
};
