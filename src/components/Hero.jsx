
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container container">

        {/* Left: Hero content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1>
            Manjula Sai Nikhil
            <br />
            <span>AI Engineer.</span>
          </h1>

          <h2>
            Building intelligent solutions
            <br />
            for real-world problems.
          </h2>

          <p className="hero-description">
            I work with Python, Machine Learning, Generative AI,
            and modern web technologies to build intelligent
            applications that solve practical problems.
          </p>

          {/* Action buttons */}
          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="/resume.pdf" className="secondary-button">
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* Social links */}
          <div className="hero-socials">
            <a
              href="https://github.com/MNikhil4354"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* Right: Profile photo */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-glow"></div>

          <div className="profile-frame">
            <img
              src="/profile.jpg"
              alt="Manjula Sai Nikhil"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="profile-placeholder">
              MSN
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
