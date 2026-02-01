import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FloatingParticles from './FloatingParticles';
import Butterflies from './Butterflies';

const Page3Garden: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const flowersBackY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const flowersFrontY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  
  const textOpacity1 = useTransform(scrollYProgress, [0.1, 0.25, 0.35], [0, 1, 0]);
  const textOpacity2 = useTransform(scrollYProgress, [0.4, 0.55, 0.65], [0, 1, 0]);
  const finalOpacity = useTransform(scrollYProgress, [0.75, 0.9], [0, 1]);
  const finalScale = useTransform(scrollYProgress, [0.75, 1], [0.95, 1]);

  return (
    <motion.section 
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 2.5, ease: "easeOut" }}
      className="relative w-full h-[300vh] bg-sky-200"
    >
      {/* Fixed Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Sky */}
        <motion.div style={{ y: skyY }} className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-100 to-amber-50" />
        
        {/* Sun */}
        <motion.div 
          style={{ y: sunY }} 
          className="absolute top-[10%] right-[10%] w-32 h-32 md:w-64 md:h-64 bg-amber-100 rounded-full blur-[40px] opacity-80"
        />
        
        {/* Clouds - Slow drifting */}
        <motion.div 
            animate={{ x: [0, 100, 0] }} 
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-[15%] left-[10%] w-64 h-24 bg-white/40 blur-[40px] rounded-full" 
        />
        
        {/* Midground Flowers (Blurred slightly) */}
        <motion.div 
            style={{ y: flowersBackY }}
            className="absolute bottom-0 left-0 w-full h-[60vh] z-10"
        >
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1470509037663-253afd7f0fdd?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-90 blur-[2px]" />
        </motion.div>

        {/* Foreground Flowers (Sharp, bottom) */}
        <motion.div 
            style={{ y: flowersFrontY }}
            className="absolute -bottom-[10%] left-0 w-full h-[70vh] z-20 origin-bottom"
        >
             {/* Using a PNG texture overlay for grass/flowers or a sharp image masked at the bottom */}
             <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=1935&auto=format&fit=crop')] bg-cover bg-bottom mask-image-linear-gradient" />
             {/* Gradient fade at bottom to blend */}
             <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-amber-900/40 to-transparent" />
        </motion.div>

        {/* Atmosphere */}
        <FloatingParticles count={50} color="bg-amber-200" type="pollen" />
        <Butterflies />
      </div>

      {/* Scrollable Content Layers */}
      <div className="relative z-30 w-full h-full pointer-events-none">
        
        {/* Section 1 Text */}
        <div className="absolute top-[30vh] w-full text-center px-6">
            <motion.div style={{ opacity: textOpacity1 }} className="backdrop-blur-sm bg-white/10 p-8 rounded-2xl inline-block">
                <h2 className="font-serif text-3xl md:text-5xl text-amber-900 font-bold mb-4 drop-shadow-sm">
                    Sunflowers don’t chase the sun.
                </h2>
                <p className="font-handwriting text-2xl md:text-4xl text-amber-800">
                    They simply turn toward it.
                </p>
            </motion.div>
        </div>

        {/* Section 2 Text */}
        <div className="absolute top-[130vh] w-full text-center px-6">
            <motion.div style={{ opacity: textOpacity2 }} className="backdrop-blur-sm bg-white/10 p-8 rounded-2xl inline-block">
                <h2 className="font-serif text-3xl md:text-5xl text-amber-900 font-bold mb-4 drop-shadow-sm">
                    That’s how my wishes work.
                </h2>
                <p className="font-handwriting text-2xl md:text-4xl text-amber-800">
                    They always turn toward you.
                </p>
            </motion.div>
        </div>

        {/* Final Card */}
        <div className="absolute top-[220vh] w-full flex justify-center px-6 pb-20">
            <motion.div 
                style={{ opacity: finalOpacity, scale: finalScale }} 
                className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-sm shadow-[0_0_50px_rgba(251,191,36,0.2)] max-w-lg text-center border border-amber-100"
            >
                <h1 className="font-serif text-4xl md:text-6xl text-amber-600 mb-6">
                    Happy February,<br/>Yashika 🌻
                </h1>
                <p className="font-serif text-lg md:text-xl text-stone-600 leading-relaxed mb-8">
                    May this month treat you gently,
                    <br />love you softly,
                    <br />and remind you —
                </p>
                <p className="font-handwriting text-3xl md:text-4xl text-rose-500">
                    you are deeply cherished.
                </p>
                <div className="mt-8 text-xs tracking-widest text-amber-400 uppercase opacity-60">
                    Always.
                </div>
            </motion.div>
        </div>

      </div>

      {/* Scroll Indicator (Only visible at start) */}
      <motion.div 
        animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 text-white mix-blend-overlay"
        style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
      >
        <span className="text-sm tracking-widest">SCROLL GENTLY</span>
      </motion.div>
    </motion.section>
  );
};

export default Page3Garden;