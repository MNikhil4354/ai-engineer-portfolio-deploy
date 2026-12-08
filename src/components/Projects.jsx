
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Stroke Risk Prediction",
    category: "Machine Learning",
    description:
      "An end-to-end machine learning project that predicts the likelihood of stroke using patient health data. I performed data preprocessing, exploratory data analysis, model training, and evaluation. I used Gradient Boosting and threshold tuning to improve the identification of high-risk cases.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Gradient Boosting",
    ],
    github: "https://github.com/MNikhil4354/Stroke-risk-prediction-",
    visual: "stroke",
    alignment: "left",
  },
  {
    number: "02",
    title: "AI Engineer Portfolio",
    category: "AI & Full Stack Development",
    description:
      "A personal portfolio built to present my technical background, projects, and experience. It includes an AI-powered chatbot using Retrieval-Augmented Generation (RAG), a FastAPI backend, and a React frontend.",
    technologies: [
      "React",
      "JavaScript",
      "Python",
      "FastAPI",
      "Gemini API",
      "RAG",
    ],
    github: "https://github.com/MNikhil4354",
    visual: "portfolio",
    alignment: "right",
  },
  {
    number: "03",
    title: "Road Crack Detection",
    category: "Computer Vision",
    description:
      "A computer vision project focused on detecting road cracks from images. The workflow includes image preprocessing, examining crack features, and exploring YOLO-based object detection techniques using Python and deep learning tools.",
    technologies: [
      "Python",
      "OpenCV",
      "PyTorch",
      "YOLO",
    ],
    github: "https://github.com/MNikhil4354",
    visual: "road",
    alignment: "left",
  },
];

function ProjectVisual({ type, number }) {
  return (
    <div className={`project-visual project-visual-${type}`}>
      <div className="project-visual-glow" />

      <div className="project-visual-window">
        <div className="project-window-top">
          <div className="project-window-dots">
            <span />
            <span />
            <span />
          </div>
          <span>PROJECT_{number}</span>
        </div>

        {type === "stroke" && (
          <div className="stroke-preview">
            <div className="preview-label">STROKE RISK ANALYSIS</div>
            <div className="stroke-score">
              <span>MODEL ROC-AUC</span>
              <strong>0.83</strong>
            </div>
            <div className="preview-bars">
              <span style={{ height: "45%" }} />
              <span style={{ height: "72%" }} />
              <span style={{ height: "55%" }} />
              <span style={{ height: "90%" }} />
              <span style={{ height: "65%" }} />
              <span style={{ height: "82%" }} />
            </div>
            <div className="preview-caption">
              MACHINE LEARNING · PREDICTIVE ANALYTICS
            </div>
          </div>
        )}

        {type === "portfolio" && (
          <div className="portfolio-preview">
            <div className="portfolio-preview-heading">
              <span>MY PORTFOLIO</span>
              <span>AI ENGINEER</span>
            </div>
            <div className="portfolio-preview-title">
              Building with
              <strong>Artificial Intelligence.</strong>
            </div>
            <div className="portfolio-preview-lines">
              <span />
              <span />
              <span />
            </div>
            <div className="portfolio-preview-tags">
              <span>REACT</span>
              <span>FASTAPI</span>
              <span>RAG</span>
            </div>
          </div>
        )}

        {type === "road" && (
          <div className="road-preview">
            <div className="road-preview-image">
              <div className="road-surface" />
              <div className="crack-line crack-one" />
              <div className="crack-line crack-two" />
              <div className="detection-box">
                <span>CRACK DETECTED</span>
              </div>
            </div>
            <div className="road-preview-caption">
              <span>YOLO DETECTION</span>
              <span>COMPUTER VISION</span>
            </div>
          </div>
        )}
      </div>

      <span className="project-visual-number">{number}</span>
    </div>
  );
}

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">SELECTED WORK</p>
          <h2>
            Projects I've <span>Built</span>
          </h2>
          <p className="section-subtitle">
            A closer look at the projects where I explore,
            build, and apply AI and software technologies.
          </p>
        </motion.div>

        <div className="project-showcase-list">
          {projects.map((project, index) => (
            <motion.article
              className={`project-showcase project-showcase-${project.alignment}`}
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <ProjectVisual
                type={project.visual}
                number={project.number}
              />

              <div className="project-showcase-details">
                <div className="project-showcase-meta">
                  <span>{project.number} / 03</span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-showcase-description">
                  {project.description}
                </p>

                <div className="project-showcase-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-showcase-link"
                >
                  <span>Explore Project</span>
                  
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
