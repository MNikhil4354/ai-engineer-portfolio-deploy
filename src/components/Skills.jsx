
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Generative AI",
      "RAG",
      "Prompt Engineering",
      "MCP",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    skills: [
      "React",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Docker",
      "AWS",
      "Vercel",
      "ChatGPT",
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);

  const selectedCategory = skillCategories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            Explore my technical skills by selecting a category below.
          </p>
        </motion.div>

        <div className="skill-category-buttons">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              className={`skill-category-button ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() =>
                setActiveCategory(
                  activeCategory === category.id ? null : category.id
                )
              }
            >
              {category.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {selectedCategory && (
            <motion.div
              key={selectedCategory.id}
              className="skill-category-content"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3>{selectedCategory.title}</h3>

              <div className="skill-items">
                {selectedCategory.skills.map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="skill-mark">✦</span>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Skills;
