import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Particle } from '../types';

interface FloatingParticlesProps {
  count?: number;
  color?: string;
  type?: 'dust' | 'pollen' | 'petals';
}

const FloatingParticles: React.FC<FloatingParticlesProps> = ({ 
  count = 20, 
  color = 'bg-white',
  type = 'dust'
}) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (type === 'petals' ? 8 : 3) + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
  }, [count, type]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${color} opacity-40 blur-[1px]`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: type === 'petals' ? undefined : undefined
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;