import React, { useRef } from 'react';
import { useScroll, useSpring, useMotionValueEvent } from 'motion/react';

const ScrollVideoBackground: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Create a smooth spring for the scroll progress to reduce jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration && videoRef.current.readyState >= 2) {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const heroHeight = window.innerHeight;
      const heroProgressThreshold = heroHeight / totalHeight;
      
      // Map scroll progress to video duration, capping it at 1 (end of video)
      const videoProgress = Math.min(latest / heroProgressThreshold, 1);
      const targetTime = videoProgress * videoRef.current.duration;
      
      // Only update if the difference is significant to save CPU
      if (Math.abs(videoRef.current.currentTime - targetTime) > 0.02) {
        videoRef.current.currentTime = targetTime;
      }
    }
  });

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-transparent">
      <video
        ref={videoRef}
        src="https://firm-jade-rbwh8e4iro.edgeone.app/download%20(2).mp4"
        className="w-full h-full object-cover opacity-[0.55]"
        muted
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/40"></div>
    </div>
  );
};

export default ScrollVideoBackground;
