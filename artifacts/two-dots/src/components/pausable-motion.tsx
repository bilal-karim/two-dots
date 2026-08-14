import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type TargetAndTransition,
  type Transition,
} from 'framer-motion';

type PausableMotionProps = Omit<HTMLMotionProps<'div'>, 'animate' | 'transition' | 'ref'> & {
  paused: boolean;
  animation: TargetAndTransition;
  transition: Transition;
};

export function PausableMotion({
  paused,
  animation,
  transition,
  ...props
}: PausableMotionProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<ReturnType<typeof animate> | null>(null);
  const animationRef = useRef(animation);
  const transitionRef = useRef(transition);
  const pausedRef = useRef(paused);
  const prefersReducedMotion = useReducedMotion();
  pausedRef.current = paused;

  useEffect(() => {
    const element = elementRef.current;
    if (!element || prefersReducedMotion) return;

    const playback = animate(
      element,
      animationRef.current,
      transitionRef.current,
    );
    playbackRef.current = playback;

    if (pausedRef.current) playback.pause();

    return () => {
      playback.stop();
      playbackRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const playback = playbackRef.current;
    if (!playback || prefersReducedMotion) return;

    if (paused) {
      playback.pause();
    } else {
      playback.play();
    }
  }, [paused, prefersReducedMotion]);

  return <motion.div {...props} ref={elementRef} />;
}