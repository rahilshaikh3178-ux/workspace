import { useState, useEffect, useRef } from 'react';

type SceneDurations = Record<string, number>;

export function useVideoPlayer({ durations }: { durations: SceneDurations }) {
  const keys = Object.keys(durations);
  const [currentScene, setCurrentScene] = useState(0);
  const hasStoppedRef = useRef(false);

  useEffect(() => {
    window.startRecording?.();

    let sceneIndex = 0;
    let totalElapsed = 0;
    const totalDuration = keys.reduce((sum, k) => sum + durations[k], 0);

    const advance = () => {
      sceneIndex = (sceneIndex + 1) % keys.length;
      setCurrentScene(sceneIndex);

      if (sceneIndex === 0 && !hasStoppedRef.current) {
        hasStoppedRef.current = true;
        window.stopRecording?.();
      }
    };

    const timers: ReturnType<typeof setTimeout>[] = [];

    keys.forEach((key, i) => {
      totalElapsed += durations[key];
      const timer = setTimeout(() => {
        advance();
      }, totalElapsed);
      timers.push(timer);
    });

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return { currentScene };
}
