import React from 'react';
import { motion } from 'framer-motion';

const Butterfly = ({ delay, x, y, scale }: { delay: number, x: number[], y: number[], scale: number }) => (
  <motion.div
    className="absolute z-20 pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: [0, 1, 1, 0],
      left: x.map(val => `${val}%`),
      top: y.map(val => `${val}%`),
    }}
    transition={{
      duration: 15,
      delay: delay,
      repeat: Infinity,
      repeatDelay: Math.random() * 5,
      ease: "easeInOut"
    }}
  >
    <motion.div 
        animate={{ scale: [1, 0.8, 1], rotate: [0, 5, -5, 0] }} 
        transition={{ duration: 0.2, repeat: Infinity }}
        style={{ scale }}
    >
        {/* Simple SVG Butterfly */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12C12 12 8 6 3 9C-2 12 3 18 12 12Z" fill="#FCD34D" fillOpacity="0.8"/>
            <path d="M12 12C12 12 16 6 21 9C26 12 21 18 12 12Z" fill="#FCD34D" fillOpacity="0.8"/>
            <path d="M12 12C12 12 9 18 5 19C1 20 6 12 12 12Z" fill="#F59E0B" fillOpacity="0.8"/>
            <path d="M12 12C12 12 15 18 19 19C23 20 18 12 12 12Z" fill="#F59E0B" fillOpacity="0.8"/>
        </svg>
    </motion.div>
  </motion.div>
);

const Butterflies: React.FC = () => {
  return (
    <>
      <Butterfly delay={0} x={[10, 30, 60]} y={[80, 60, 40]} scale={1} />
      <Butterfly delay={5} x={[90, 70, 40]} y={[70, 50, 20]} scale={0.8} />
      <Butterfly delay={2} x={[40, 60, 80]} y={[90, 70, 50]} scale={1.2} />
    </>
  );
};

export default Butterflies;