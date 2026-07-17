import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import "./Experience.css";

// Replace with your actual LeetCode username — the stats card fetches your
// solved counts live from a public LeetCode stats API using this.
const LEETCODE_USERNAME = "your-leetcode-username";

// LeetCode's public API doesn't expose a topic/skills breakdown without
// login, so this stays a static list — edit it to match your own strengths.
const LEETCODE_SKILLS = [
  "Arrays",
  "Strings",
  "Hashing",
  "Two Pointers",
  "Recursion",
  "Sorting",
  "Binary Search",
];

/**
 * Local, self-contained parallax wrapper — no external file needed.
 * speed > 1 -> moves faster than normal scroll (foreground feel)
 * speed < 1 -> moves slower than normal scroll (background feel)
 */
function ParallaxLayer({ children, speed = 1, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const travel = 220 * (speed - 1);
  const y = useTransform(scrollYProgress, [0, 1], [-travel, travel]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

// Replace `image` with your actual screenshots later (same pattern as
// Projects: swap the placeholder string for your real image path/URL).
// Replace `description` with your own write-up — this is placeholder text
// only, loosely themed around each event's name so it's not empty.
const experiences = [
  {
    id: 1,
    title: "Buildathon",
    tag: "Hackathon",
    description:
      "Built a working prototype under a tight deadline as part of a team, going from idea to a demo-able product in a single sprint. Replace this with what you actually built, the problem it solved, and your role in the team.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7346561108498898944/",
    image: "YOUR_BUILDATHON_IMAGE",
    speed: 1.1,
  },
  {
    id: 2,
    title: "DSA",
    tag: "Problem Solving",
    description:
      "Focused on strengthening core data structures and algorithms — consistent problem solving, pattern recognition, and improving solution efficiency. Replace this with your platform, problem count, rank, or specific milestone.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7451197272488411136/",
    image: "YOUR_DSA_IMAGE",
    speed: 0.9,
  },
  {
    id: 3,
    title: "Hacknovate",
    tag: "Hackathon",
    description:
      "Collaborated in a fast-paced hackathon environment, building and pitching a solution against the clock. Replace this with the project name, tech stack used, and outcome (finalist, winner, learnings, etc).",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7455841593653317632/",
    image: "YOUR_HACKNOVATE_IMAGE",
    speed: 1.15,
  },
];

function LeetCodeStatsCard() {
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
      try {
        const res = await fetch(
          `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`
        );
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        if (data.status === "error") throw new Error("Invalid username");
        if (!cancelled) {
          setStats(data);
          setStatus("success");
        }
      } catch (cancelled) {
        if (!cancelled) setStatus("error");
      }
    }

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const difficulties = stats
    ? [
        { label: "Easy", solved: stats.easySolved, total: stats.totalEasy, tone: "easy" },
        { label: "Medium", solved: stats.mediumSolved, total: stats.totalMedium, tone: "medium" },
        { label: "Hard", solved: stats.hardSolved, total: stats.totalHard, tone: "hard" },
      ]
    : [];

  return (
    <motion.div
      className="leetcode-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="leetcode-card__header">
        <div className="leetcode-card__title-row">
          <Code2 size={20} />
          <h3>LeetCode Progress</h3>
        </div>
        {status === "success" && (
          <span className="leetcode-card__live">
            <span className="leetcode-card__live-dot" />
            Live
          </span>
        )}
      </div>

      {status === "loading" && (
        <p className="leetcode-card__status">Fetching your latest stats…</p>
      )}

      {status === "error" && (
        <p className="leetcode-card__status">
          Couldn't load live stats right now — check out the profile directly
          on{" "}
          <a
            href={`https://leetcode.com/${LEETCODE_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode
          </a>
          .
        </p>
      )}

      {status === "success" && stats && (
        <>
          <div className="leetcode-card__total">
            <span className="leetcode-card__total-number">
              {stats.totalSolved}
            </span>
            <span className="leetcode-card__total-label">
              / {stats.totalQuestions} solved
            </span>
          </div>

          <div className="leetcode-card__breakdown">
            {difficulties.map((d) => (
              <div
                key={d.label}
                className={`leetcode-diff leetcode-diff--${d.tone}`}
              >
                <div className="leetcode-diff__row">
                  <span>{d.label}</span>
                  <span>
                    {d.solved} / {d.total}
                  </span>
                </div>
                <div className="leetcode-diff__bar">
                  <div
                    className="leetcode-diff__fill"
                    style={{
                      width: d.total
                        ? `${Math.min((d.solved / d.total) * 100, 100)}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="leetcode-card__skills">
        <span className="leetcode-card__skills-label">Core skills</span>
        <div className="leetcode-card__skills-list">
          {LEETCODE_SKILLS.map((skill) => (
            <span key={skill} className="leetcode-skill-chip">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Experience() {
  const [activeId, setActiveId] = useState(null);

  const handleNodeClick = (id) => {
    setActiveId((prev) => (prev === null ? id : null));
  };

  return (
    <section
      className="experience"
      id="experience"
      onClick={() => setActiveId(null)}
    >
      <ParallaxLayer speed={0.7}>
        <h2 className="experience__title">Experience</h2>
      </ParallaxLayer>

      <div className="experience__map">
        <ParallaxLayer speed={0.5} className="experience__path-layer">
          <svg
            className="experience__path"
            viewBox="0 0 1000 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 60 18 L 940 18"
            />
          </svg>
        </ParallaxLayer>

        {experiences.map((exp, index) => {
          const isActive = activeId === exp.id;

          return (
            <ParallaxLayer
              key={exp.id}
              speed={exp.speed}
              className={`experience__node experience__node--${index + 1}`}
            >
              <motion.div
                layout
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                className={`experience__card ${
                  isActive ? "experience__card--active" : ""
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNodeClick(exp.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    handleNodeClick(exp.id);
                  }
                }}
                transition={{ layout: { duration: 0.3, ease: "easeInOut" } }}
              >
                <span className="experience__pin" />

                <div className="experience__thumb">
                  <img src={exp.image} alt={exp.title} />
                </div>

                <div className="experience__card-body">
                  <span className="experience__tag">{exp.tag}</span>
                  <h3 className="experience__card-title">{exp.title}</h3>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="experience__details"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <p className="experience__desc">{exp.description}</p>

                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="experience__link-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View LinkedIn Post
                          <ExternalLink size={15} />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </ParallaxLayer>
          );
        })}
      </div>

      <LeetCodeStatsCard />
    </section>
  );
}

export default Experience;