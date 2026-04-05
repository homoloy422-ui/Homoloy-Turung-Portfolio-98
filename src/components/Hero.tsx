import { useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden bg-transparent">
      <div className="max-w-4xl mx-auto w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-8 border border-blue-100 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Available for new opportunities
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight text-gray-900 mb-8 leading-[0.95]">
            Crafting <span className="text-blue-600">Digital</span> Experiences.
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
            I'm Homoloy Turung, a UI/UX designer dedicated to bridging the gap between human needs and technical constraints with elegant, functional solutions.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium flex items-center gap-2 hover:bg-black transition-all shadow-lg shadow-gray-200"
            >
              View My Work
              <ArrowDownRight size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
