import { useEffect } from 'react';

interface ShortcutHandler {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
}

/**
 * Hook to manage global keyboard shortcuts for the editor.
 */
export function useKeyboardShortcuts(handlers: ShortcutHandler[]) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable
      ) {
        return;
      }

      const handler = handlers.find(h => {
        const keyMatch = h.key.toLowerCase() === e.key.toLowerCase();
        const ctrlMatch = !!h.ctrl === (e.ctrlKey || e.metaKey);
        const shiftMatch = !!h.shift === e.shiftKey;
        const altMatch = !!h.alt === e.altKey;
        return keyMatch && ctrlMatch && shiftMatch && altMatch;
      });

      if (handler) {
        e.preventDefault();
        handler.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
