import "./Skills.css";
import { motion } from "framer-motion";
import { useRef } from "react";

function Skills() {
  const refs = useRef([]);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const floatVariants = [
    "float-a",
    "float-b",
    "float-c",
    "float-d",
  ];

  const categories = [
    {
      title: "Languages",
      skills: [
        {
          name: "C++",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        },
        {
          name: "Python",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        },
        {
          name: "JavaScript",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        },
      ],
    },
    {
      title: "Frontend",
      skills: [
        {
          name: "React",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        },
        {
          name: "HTML",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        },
        {
          name: "CSS",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        },
        {
          name: "Tailwind",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        },
      ],
    },
    {
      title: "Backend",
      skills: [
        {
          name: "Flask",
          logo: "https://skillicons.dev/icons?i=flask",
        },
        {
          name: "FastAPI",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
        },
      ],
    },
    {
      title: "AI / ML",
      skills: [
        {
          name: "NumPy",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
        },
        {
          name: "Pandas",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
        },
        {
          name: "Matplotlib",
          logo: "https://cdn.simpleicons.org/materialformkdocs/2563eb",
        },
        {
          name: "Seaborn",
          logo: "https://cdn.simpleicons.org/python/4B8BBE",
        },
        {
          name: "Scikit Learn",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
        },
      ],
    },
    {
      title: "Database",
      skills: [
        {
          name: "MySQL",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        },
        {
          name: "SQLite",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
        },
        {
          name: "Firebase",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
        },
      ],
    },
    {
      title: "Developer Tools",
      skills: [
        {
          name: "Git",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        },
        {
          name: "GitHub",
          logo: "https://skillicons.dev/icons?i=github",
        },
        {
          name: "Claude",
          logo: "https://cdn.simpleicons.org/claude/D97757",
        },
      ],
    },
  ];

  const handleMouseDown = (event, index) => {
    isDown.current = true;
    refs.current[index].classList.add("active");
    startX.current = event.pageX - refs.current[index].offsetLeft;
    scrollLeft.current = refs.current[index].scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    refs.current.forEach((ref) => {
      if (ref) ref.classList.remove("active");
    });
  };

  const handleMouseUp = () => {
    isDown.current = false;
    refs.current.forEach((ref) => {
      if (ref) ref.classList.remove("active");
    });
  };

  const handleMouseMove = (event, index) => {
    if (!isDown.current) return;

    event.preventDefault();

    const x = event.pageX - refs.current[index].offsetLeft;
    const walk = (x - startX.current) * 1.8;
    refs.current[index].scrollLeft = scrollLeft.current - walk;
  };

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.h2
          className="skills-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Tech Stack
        </motion.h2>

        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            className="skill-category"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
          >
            <div className="category-header">
              <h3>{category.title}</h3>
            </div>

            <div
              className="cards"
              ref={(element) => {
                refs.current[index] = element;
              }}
              onMouseDown={(event) => handleMouseDown(event, index)}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={(event) => handleMouseMove(event, index)}
            >
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  className={`skill-card ${floatVariants[skillIndex % floatVariants.length]}`}
                >
                  <div
                    className="skill-logo-wrap"
                  >
                    <img
                      className="skill-logo"
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      loading="lazy"
                      draggable="false"
                    />
                  </div>
                  <h4 className="skill-title">
                    <span className="skill-name-track">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-name skill-name-echo">{skill.name}</span>
                    </span>
                  </h4>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
