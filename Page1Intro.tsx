import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import FloatingParticles from './FloatingParticles';

interface Props {
  onNext: () => void;
}

const Page1Intro: React.FC<Props> = ({ onNext }) => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.8, delayChildren: 1 }
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-t from-orange-100 via-rose-100 to-slate-50 text-stone-800"
    >
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0">
         {/* Sun glow */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-orange-300 rounded-full blur-[120px]"
        />
        <FloatingParticles count={30} color="bg-rose-300" type="petals" />
      </div>

      <div className="z-10 text-center px-6 max-w-2xl">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div className="space-y-4">
            <motion.p variants={textVariants} className="font-serif text-3xl md:text-5xl tracking-wide text-stone-700 leading-tight">
              February arrived quietly...
            </motion.p>
            <motion.p variants={textVariants} className="font-serif text-3xl md:text-5xl tracking-wide text-rose-800 leading-tight">
              but my heart noticed.
            </motion.p>
          </motion.div>

          <motion.p variants={textVariants} className="font-handwriting text-2xl md:text-3xl text-stone-500 pt-4">
            Because it always begins where you exist.
          </motion.p>

          <motion.div variants={textVariants} className="pt-12 border-t border-rose-200/50 w-1/2 mx-auto" />

          <motion.p variants={textVariants} className="font-sans text-sm md:text-base tracking-widest uppercase text-stone-400">
            This isn’t a website. It’s a feeling.
          </motion.p>
        </motion.div>
      </div>

      {/* Button */}
      <motion.div 
        className="absolute bottom-20 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: showButton ? 1 : 0 }}
        transition={{ duration: 2 }}
      >
        <button 
          onClick={onNext}
          className="group relative px-8 py-3 bg-white/30 backdrop-blur-sm border border-white/50 rounded-full 
                     text-rose-900 font-serif text-lg tracking-wider transition-all duration-500 
                     hover:bg-white/50 hover:shadow-[0_0_30px_rgba(255,228,230,0.6)] flex items-center gap-3"
        >
          <span>Let me show you</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 animate-pulse" />
        </button>
      </motion.div>
    </motion.section>
  );
};

export default Page1Intro;