
import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">MY PROFESSIONAL JOURNEY</p>
          <h2>
            Experience & <span>Internship</span>
          </h2>
          <p className="section-subtitle">
            My practical learning experience and professional development.
          </p>
        </motion.div>

        <div className="experience-timeline">
          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="experience-marker">
              <BriefcaseBusiness size={20} />
            </div>

            <div className="experience-content">
              <span className="experience-type">INTERNSHIP</span>

              <h3>Data Science Intern</h3>
              <h4>360DigiTMG</h4>

              <div className="experience-meta">
                <span>
                  <CalendarDays size={15} />
                  August 2025 – February 2026
                </span>
                <span>
                  <MapPin size={15} />
                  Hyderabad, India
                </span>
              </div>

              <p>
                Gained practical experience in data science, machine
                learning, and AI workflows through hands-on projects
                and technical training.
              </p>

              <ul>
                <li>Performed exploratory data analysis and data cleaning.</li>
                <li>Worked with feature engineering and data preprocessing.</li>
                <li>Built and evaluated machine learning models using Python and Scikit-learn.</li>
                <li>Explored deep learning and computer vision workflows.</li>
                <li>Worked on road crack detection using YOLO-based object detection.</li>
              </ul>

              <div className="experience-tags">
                <span>Python</span>
                <span>Pandas</span>
                <span>NumPy</span>
                <span>Scikit-learn</span>
                <span>OpenCV</span>
                <span>YOLO</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
