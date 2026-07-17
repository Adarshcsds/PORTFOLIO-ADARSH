import  { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Projects.css";

const projects = [
  {
    id: 1,
    name: "DavaDarpan",
    description:
      "Complete Hospital Management Platform built using Flask. Features include authentication, appointments, patient records, nurse dashboard, medicine management and secure database integration.",
    techStack: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "Bootstrap"],
    github: "https://github.com/Adarshcsds/DavaDarpan",
    live: "https://lnkd.in/gtVyh7e4",
    image: "/assets/experiences/projects/Screenshot 2026-07-14 134826.png",
  },
  {
    id: 2,
    name: "Loan Defaulter Prediction",
    description:
      "Machine Learning model that predicts loan defaults using preprocessing, feature engineering and classification algorithms.",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
    github: "https://github.com/Adarshcsds/LOAN-DEFAULTER-MODEL",
    live: null,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    name: "House Price Prediction",
    description:
      "Regression model that predicts house prices using multiple property features.",
    techStack: ["Python", "Regression", "Pandas", "Machine Learning"],
    github: "https://github.com/Adarshcsds/HOUSE-PRICE-PREDICTION-MODEL",
    live: null,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    name: "Customer Churn Prediction",
    description:
      "Predicts customer churn using machine learning classification algorithms.",
    techStack: ["Python", "Classification", "Pandas", "Machine Learning"],
    github: "https://github.com/Adarshcsds/CHURN-MODEL",
    live: null,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYSaIcT_AFDyQ6cu1ASJApc1-3aDMl-WC8oFasoc3uBQ&s=10",
  },
];

const CHIP_COLORS = [
  "amber",
  "blue",
  "violet",
  "rose",
  "emerald",
  "cyan",
  "pink",
  "orange",
  "teal",
  "yellow",
  "purple",
  "slate",
];

const TECH_COLOR_MAP = {
  python: "amber",
  flask: "slate",
  sqlalchemy: "rose",
  postgresql: "blue",
  bootstrap: "purple",
  pandas: "pink",
  numpy: "cyan",
  "scikit-learn": "orange",
  regression: "emerald",
  "machine learning": "violet",
  classification: "teal",
};

const getChipColor = (tech) => {
  const key = tech.toLowerCase();
  if (TECH_COLOR_MAP[key]) return TECH_COLOR_MAP[key];
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % CHIP_COLORS.length;
  }
  return CHIP_COLORS[Math.abs(hash) % CHIP_COLORS.length];
};

// Shared spring used for the card's own resize/reflow (its width growing to
// fill the row as siblings leave, or shrinking back as they return).
const cardLayoutTransition = {
  type: "spring",
  stiffness: 210,
  damping: 26,
  mass: 1,
};

// Cards on the left half of the row fly out left, right half flies out
// right — a "split takeover" exit. custom = { dir, index }.
const cardVariants = {
  hidden: ({ dir, index }) => ({
    opacity: 0,
    y: 24,
    x: dir * 50,
    transition: { duration: 0.4, ease: "easeOut", delay: index * 0.07 },
  }),
  visible: ({  index }) => ({
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: index * 0.07 },
  }),
  exit: ({ dir }) => ({
    opacity: 0,
    x: dir * 520,
    scale: 0.9,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
};

const shortDescVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.15, ease: "easeIn" } },
};

const expandedContentVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: 0.3 + i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  exit: (i) => ({
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.18, delay: i * 0.02, ease: "easeIn" },
  }),
};

function Projects() {
  const [activeId, setActiveId] = useState(null);

  const handleCardClick = (id) => {
    setActiveId((prev) => (prev === null ? id : null));
  };

  return (
    <section
      className="projects"
      id="projects"
      onClick={() => setActiveId(null)}
    >
      <motion.h2
        className="projects__title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Projects
      </motion.h2>

      <motion.div className="projects__grid" layout>
        <AnimatePresence mode="popLayout">
          {projects
            .filter((project) => activeId === null || project.id === activeId)
            .map((project) => {
              const isActive = activeId === project.id;
              const originalIndex = projects.findIndex(
                (p) => p.id === project.id
              );
              const dir = originalIndex < projects.length / 2 ? -1 : 1;

              return (
                <motion.div
                  key={project.id}
                  layout
                  custom={{ dir, index: originalIndex }}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={`project-card ${
                    isActive ? "project-card--active" : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(project.id);
                  }}
                  transition={{ layout: cardLayoutTransition }}
                  whileHover={
                    !activeId
                      ? {
                          y: -8,
                          scale: 1.015,
                          transition: { duration: 0.25, ease: "easeOut" },
                        }
                      : {}
                  }
                  whileTap={{ scale: isActive ? 0.99 : 0.97 }}
                >
                  <motion.div
                    layout="position"
                    transition={{ layout: cardLayoutTransition }}
                    className="project-card__image-wrap"
                  >
                    <motion.img
                      layout="position"
                      transition={{ layout: cardLayoutTransition }}
                      src={project.image}
                      alt={project.name}
                      className="project-card__image"
                    />
                    <div className="project-card__image-overlay" />
                  </motion.div>

                  <motion.div
                    layout="position"
                    transition={{ layout: cardLayoutTransition }}
                    className="project-card__body"
                  >
                    <motion.h3
                      layout="position"
                      transition={{ layout: cardLayoutTransition }}
                      className="project-card__title"
                    >
                      {project.name}
                    </motion.h3>

                    <AnimatePresence mode="wait">
                      {!isActive && (
                        <motion.p
                          key="short-desc"
                          className="project-card__desc"
                          variants={shortDescVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                        >
                          {project.description}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div className="project-card__expanded">
                          <motion.p
                            className="project-card__full-desc"
                            custom={0}
                            variants={expandedContentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                          >
                            {project.description}
                          </motion.p>

                          <motion.div
                            className="project-card__chips"
                            custom={1}
                            variants={expandedContentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                          >
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className={`tech-chip tech-chip--${getChipColor(
                                  tech
                                )}`}
                              >
                                {tech}
                              </span>
                            ))}
                          </motion.div>

                          <motion.div
                            className={`project-card__actions ${
                              !project.live
                                ? "project-card__actions--single"
                                : ""
                            }`}
                            custom={2}
                            variants={expandedContentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn--secondary"
                              onClick={(e) => e.stopPropagation()}
                            >
                              GitHub
                            </a>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn--primary"
                                onClick={(e) => e.stopPropagation()}
                              >
                                Live Demo
                              </a>
                            )}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default Projects;