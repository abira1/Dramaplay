import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <AnimatePresence>
      {isVisible &&
      <motion.div
        initial={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        transition={{
          duration: 0.5
        }}
        className="fixed inset-0 w-full h-full bg-[var(--bg-color)] flex justify-center items-center z-[10000] pointer-events-none">

          <motion.div
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            duration: 0.5
          }}
          className="font-audiowide text-5xl text-[var(--theme-color)] text-center">

            DRAMA
            <span className="font-sans text-[var(--play-color)] text-4xl ml-1.5 font-medium">
              play
            </span>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}