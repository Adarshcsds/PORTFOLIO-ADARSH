import "./Hero.css";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download  } from "lucide-react";

function Hero({ darkMode }) {
  return (
    <section
      id="home"
      className={`hero ${darkMode ? "hero-dark" : "hero-light"}`}
    >
      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-left">

          <motion.p
            className="hello"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
          >
          👋
          <br>

          </br>
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: .7,
              delay: .2
            }}
          >
            Adarsh Dubey
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: .8,
              delay: .5
            }}
          >
            <TypeAnimation
              sequence={[
                "AI / ML Enthusiast",
                1800,
                "",
                500,

                "Python Backend Developer",
                1800,
                "",
                500,

                "React Developer",
                1800,
                "",
                500,
              ]}
              speed={50}
              repeat={Infinity}
              className="profession"
            />
          </motion.div>

          <motion.div
            className="education"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: .8,
              delay: .8
            }}
          >

            <p>
              <strong>B.Tech CSE (Data Science)</strong>
              &nbsp;|&nbsp;
              2024 – 2028
            </p>

            <p>
              ABES Institute of Technology, Ghaziabad
            </p>

          </motion.div>

          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: .8,
              delay: 1
            }}
          >
            Building intelligent AI solutions and scalable
            Python backend applications with React.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: .8,
              delay: 1.2
            }}
          >

            <a
              href="/assets/Adarsh_Sushil_Dubey_ATS_Resume.pdf"
              download
            >
              <button className="resume-btn">

                <Download size={18} />

                Download Resume

              </button>
            </a>

            <a
              href="https://github.com/Adarshcsds"
              target="_blank"
              rel="noreferrer"
            >
              <button className="github-btn">

                GitHub

              </button>
            </a>

          </motion.div>

        </div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{
            opacity: 0,
            scale: .8,
            x: 50
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0
          }}
          transition={{
            duration: 1,
            delay: 1.3
          }}
        >

          <div className="image-ring">

            <img
              src="/assets/profile/1751844791672.png"
              alt="Adarsh Dubey"
              className="profile-image"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;