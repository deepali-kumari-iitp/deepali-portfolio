
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function IntroAnimation() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#080706]"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C76B32]/10 blur-[150px]" />
          </div>

          {/* Main content */}
          <div className="relative z-10 flex w-full flex-col items-center justify-center px-5 text-center">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-5 font-['DM_Sans'] text-[10px] tracking-[0.65em] text-[#C78A60] sm:text-xs"
            >
              WELCOME TO MY WORLD
            </motion.p>

            {/* Signature name */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.85, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.3,
              }}
              className="whitespace-nowrap font-['Allura'] text-[clamp(100px,19vw,230px)] leading-none text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, #F5E5D5 10%, #E5A16B 50%, #C76B32 90%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                filter: "drop-shadow(0 0 35px rgba(199,107,50,0.18))",
              }}
            >
              Deepali
            </motion.h1>

            {/* Animated underline */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "160px", opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-7 h-[1px] bg-gradient-to-r from-transparent via-[#D98242] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-7 font-['DM_Sans'] text-[10px] tracking-[0.5em] text-[#A99A8E] sm:text-xs"
            >
              ASPIRING SOFTWARE ENGINEER
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="mt-12 h-[2px] w-24 origin-center bg-[#B85C27]/50"
            />
          </div>

          {/* Bottom signature */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 font-['DM_Sans'] text-[9px] tracking-[0.4em] text-[#A99A8E]"
          >
            DESIGNED WITH PASSION · 2026
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
