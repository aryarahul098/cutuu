import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import FloatingParticles from './FloatingParticles';

interface Props {
  onNext: () => void;
}

const Page2Poetry: React.FC<Props> = ({ onNext }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });

  const lines = [
    "I never wanted to hold you too tightly.",
    "I was afraid love could feel heavy.",
    "",
    "So I loved you quietly...",
    "in wishes,",
    "in prayers,",
    "in every small hope I never said aloud."
  ];

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#1a1515] text-rose-50/90"
    >
      {/* Mood Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-80" />
        {/* Subtle animated blur orbs */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, -30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-900/20 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, 40, 0], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-900/20 rounded-full blur-[100px]" 
        />
        <FloatingParticles count={40} color="bg-rose-100" type="dust" />
      </div>

      <div ref={containerRef} className="z-10 max-w-xl px-8 w-full">
        <div className="space-y-6 md:space-y-8">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0 }}
              transition={{ 
                duration: 2, 
                delay: index * 1.5 + 0.5, 
                ease: "easeOut" 
              }}
              className={`
                text-xl md:text-3xl tracking-wide leading-relaxed
                ${index > 2 ? 'font-handwriting text-2xl md:text-4xl text-rose-200' : 'font-serif text-stone-300'}
                ${line === "" ? 'h-4' : ''}
              `}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 12, duration: 2 }}
          className="mt-20 text-center"
        >
          <p className="font-serif italic text-lg text-stone-500 mb-8">
            "Some love doesn’t ask to stay. It only asks to be real."
          </p>
          
          <button 
            onClick={onNext}
            className="text-sm uppercase tracking-[0.3em] text-rose-300/60 hover:text-rose-200 transition-colors duration-500 border-b border-transparent hover:border-rose-200/50 pb-1"
          >
            Walk into the garden
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Page2Poetry;