
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LaserFlow from "./LaserFlow";

function Intro() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <LaserFlow color="#e2c799" />
          <button
            type="button"
            className="intro-skip"
            onClick={() => setShowIntro(false)}
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Intro;
