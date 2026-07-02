import { useEffect, useRef } from 'react';

/**
 * Tracks the mouse position normalized to a -1..1 range (like NDC space)
 * without triggering React re-renders — consumers read the ref each frame.
 */
export default function useMousePosition() {
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      position.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return position;
}
