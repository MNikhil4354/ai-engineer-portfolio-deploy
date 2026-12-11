
import { ArrowUp, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Manjula Sai Nikhil<span>.</span>
            </a>
            <p>
              Building intelligent solutions through AI,
              machine learning, and technology.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-connect">
            <h4>Connect With Me</h4>
            <a
              href="https://github.com/MNikhil4354"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/sai-nikhil-43811537a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Manjula Sai Nikhil.
            All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
