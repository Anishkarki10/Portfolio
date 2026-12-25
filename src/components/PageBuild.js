import { useEffect, useRef, useState } from "react";
import momo from "../assets/work/inline-momo.webp";

// Step 0 is blank, 1 is the sketch, then each line of code finishes one part.
const code = [
  "<h1>Fresh momo, every day</h1>",
  '<img src="momo.webp" />',
  "<button>Order now</button>",
  "body { background: #1d4a22 }",
];
const DONE = code.length + 1;
const HOLD = 2; // extra beats on the finished page before it starts again
const BEAT = 1300;

export const PageBuild = () => {
  const root = useRef(null);
  const [step, setStep] = useState(DONE);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia) return undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(motion.matches);
    update();
    motion.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(root.current);
    return () => {
      motion.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  const running = playing && visible && !still;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setStep((s) => (s >= DONE + HOLD ? 0 : s + 1)), BEAT);
    return () => clearInterval(timer);
  }, [running]);

  // Reduced motion shows the finished page.
  const shown = still ? DONE : step;
  const part = (line) => (shown > line ? "real" : shown > 0 ? "sketch" : "blank");

  return (
    <div className="build" ref={root}>
      <div
        role="img"
        aria-label="A sketch of a café page turns into the finished page as four lines of code are typed"
      >
        <div className="build-page" data-colour={shown >= DONE}>
          <div className="build-part build-title" data-state={part(1)}>
            <span>Fresh momo, every day</span>
          </div>
          <div className="build-part build-photo" data-state={part(2)}>
            <img src={momo} width="760" height="400" loading="lazy" alt="" />
          </div>
          <div className="build-part build-button" data-state={part(3)}>
            <span>Order now</span>
          </div>
        </div>
        <div className="build-code">
          {code.map((line, index) => (
            <code key={line} data-typed={shown > index + 1} style={{ "--letters": line.length }}>
              {line}
            </code>
          ))}
        </div>
      </div>
      {!still && (
        <button type="button" className="link" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause animation" : "Play animation"}
        </button>
      )}
    </div>
  );
};
