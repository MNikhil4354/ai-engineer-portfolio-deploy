
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LaserFlow from "./LaserFlow";

function Intro() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <LaserFlow />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Intro;
