
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "SentraOps",
    category: "Agentic AI · Enterprise Intelligence",
    description:
      "An enterprise operations intelligence prototype built on historical Olist e-commerce data. LangGraph coordinates evidence gathering through MCP, hybrid RAG and statistical analysis to generate grounded investigations. The platform also includes predictive delivery risk, anomaly detection and approval-gated operations. The public demo is read-only for operational actions.",
    technologies: [
      "Python", "FastAPI", "React", "LangGraph", "LangChain", "MCP",
      "Gemini", "PostgreSQL + pgvector", "Scikit-learn", "Docker", "Azure", "GitHub Actions",
    ],
    github: "https://github.com/MNikhil4354/SentraOps",
    demo: "https://sentraops-demo.bravebay-a8a3e0cc.centralindia.azurecontainerapps.io/",
    visual: "sentraops",
    image: "/projects/sentraops.webp",
    imageAlt: "SentraOps operations overview showing historical Olist revenue, monthly orders, average order value, and regional delivery performance",
    previewLabel: "AGENTIC AI · MCP",
    alignment: "left",
  },
  {
    number: "02",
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
    image: "/projects/stroke-risk.webp",
    imageAlt: "Stroke risk factors infographic with a central brain illustration and nine risk factors",
    previewLabel: "CLINICAL ML · ROC-AUC 0.83",
    alignment: "right",
  },
  {
    number: "03",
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
    image: "/projects/portfolio-contact.jpg",
    imageAlt: "AI Engineer Portfolio Contact section with the Just Say Hi heading, message form, and GitHub and LinkedIn links",
    previewLabel: "FASTAPI · GEMINI RAG",
    alignment: "left",
  },
  {
    number: "04",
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
    image: "/projects/road-crack.jpg",
    imageAlt: "Road Crack Detection YOLO computer vision output with green bounding boxes and confidence scores",
    previewLabel: "YOLO · COMPUTER VISION",
    alignment: "right",
  },
];

function ProjectVisual({ type, number, image, imageAlt, previewLabel }) {
  const aspectRatios = { sentraops: "2048 / 1116", stroke: "1024 / 1009", portfolio: "825 / 1081" };
  const aspectRatio = aspectRatios[type];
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
          <span>PROJECT_{number} · {previewLabel}</span>
        </div>

        <div
          className="project-preview-media"
          style={aspectRatio ? { aspectRatio } : undefined}
        >
          <img
            src={image}
            alt={imageAlt}
            className="project-preview-image"
            style={aspectRatio ? { objectFit: "contain", transform: "none" } : undefined}
            loading="lazy"
          />
        </div>
      </div>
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
              className={`project-showcase project-showcase-${project.alignment} project-showcase-${project.visual}`}
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <ProjectVisual
                type={project.visual}
                number={project.number}
                image={project.image}
                imageAlt={project.imageAlt}
                previewLabel={project.previewLabel}
              />

              <div className="project-showcase-details">
                <div className="project-showcase-meta">
                  <span>{project.number} / {String(projects.length).padStart(2, "0")}</span>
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

                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-showcase-link"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-showcase-link"
                  >
                    <span>{project.demo ? "GitHub" : "Explore Project"}</span>
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
