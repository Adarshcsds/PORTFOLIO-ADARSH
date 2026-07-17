import { useEffect } from "react";
import "./CursorTrail.css";

function CursorTrail() {
  useEffect(() => {
    let lastTime = 0;

    const createParticle = (e) => {
      const now = Date.now();

      // Limit particles (about 50 per second)
      if (now - lastTime < 20) return;

      lastTime = now;

      const particle = document.createElement("span");
      particle.className = "cursor-particle";

      const size = Math.random() * 6 + 4;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;

      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;

      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 20;

      particle.style.setProperty(
        "--x",
        `${Math.cos(angle) * distance}px`
      );

      particle.style.setProperty(
        "--y",
        `${Math.sin(angle) * distance}px`
      );

      document.body.appendChild(particle);

      particle.addEventListener("animationend", () => {
        particle.remove();
      });
    };

    window.addEventListener("mousemove", createParticle);

    return () => {
      window.removeEventListener("mousemove", createParticle);
    };
  }, []);

  return null;
}

export default CursorTrail;