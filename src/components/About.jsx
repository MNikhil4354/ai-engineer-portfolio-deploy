
import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  BrainCircuit,
} from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container container">

        {/* Section Heading */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
          <p className="section-subtitle">
            My background, journey, and passion for technology.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="about-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-icon">
            <BrainCircuit size={32} />
          </div>

          <h3>Hello, I'm Manjula Sai Nikhil</h3>

          <p>
            I am a Computer Science graduate interested in Artificial
            Intelligence, Machine Learning, and Generative AI. I enjoy
            understanding real-world problems and developing practical
            technology solutions using programming and intelligent systems.
          </p>

          <p>
            My learning journey includes data analysis, machine learning
            model development, model evaluation, and exposure to deep
            learning and AI application development. I continuously improve
            my skills by building projects and exploring new technologies.
          </p>
        </motion.div>

        {/* Education and Internship */}
        <div className="about-cards">

          {/* Education Card */}
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-card-icon">
              <GraduationCap size={25} />
            </div>

            <h3>Education</h3>

            <div className="education-entry">
              <h4>Bachelor's Degree in Computer Science</h4>
              <p>
                Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya
                (SCSVMV)
              </p>
              <span>Kanchipuram, Tamil Nadu</span>
              <span>Graduated: May 2025</span>
            </div>

            <div className="education-divider"></div>

            <div className="education-entry">
              <h4>Intermediate Education</h4>
              <p>Sastra Junior College</p>
              <span>Guntakal, Andhra Pradesh</span>
              <span>March 2019 – March 2021</span>
              <span>Score: 724 / 1000</span>
            </div>
          </motion.div>

          {/* Internship Card */}
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-card-icon">
              <BriefcaseBusiness size={25} />
            </div>

            <h3>Internship Experience</h3>

            <div className="education-entry">
              <h4>Data Science Intern</h4>
              <p>360DigiTMG</p>
              <span>Hyderabad, India</span>
              <span>August 2025 – February 2026</span>
            </div>

            <div className="education-divider"></div>

            <div className="education-entry">
              <h4>Core Focus &amp; Deliverables</h4>
              <p>Machine Learning, EDA &amp; Computer Vision</p>
              <span>Feature engineering, Python &amp; Scikit-learn pipelines</span>
              <span>YOLO-based road crack detection</span>
              <a href="#experience" className="about-card-link">
                View full timeline →
              </a>
            </div>
          </motion.div>

        </div>

        {/* Areas of Interest */}
        <motion.div
          className="about-interests"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-card-icon">
            <Code2 size={25} />
          </div>

          <h3>Areas of Interest</h3>

          <div className="interest-tags">
            <span>Artificial Intelligence</span>
            <span>Machine Learning</span>
            <span>Generative AI</span>
            <span>Python Development</span>
            <span>Data Science</span>
            <span>Deep Learning</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
