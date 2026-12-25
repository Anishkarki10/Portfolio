import { useState } from "react";
import supaBefore from "../assets/work/supa-before.webp";
import supaNow from "../assets/work/supa-now.webp";
import proteinBefore from "../assets/work/protein-before.webp";
import proteinNow from "../assets/work/protein-now.webp";

const works = [
  {
    name: "The Next Protein Nepal",
    size: [1200, 708],
    before: {
      src: proteinBefore,
      alt: "Earlier opening: The future of protein starts here, in large type on dark green",
      note: "Opened with a slogan. The food was only named in the small text below.",
    },
    now: {
      src: proteinNow,
      alt: "Current opening: Plant-based meat, made in Nepal, beside a bowl of curry",
      note: "Says what the food is and shows it cooked.",
    },
  },
  {
    name: "Supa Auto Link",
    size: [1200, 690],
    before: {
      src: supaBefore,
      alt: "Earlier stock list: a grid of six bike cards with badges and buttons",
      note: "Listed the latest bikes and left the sorting to you.",
    },
    now: {
      src: supaNow,
      alt: "Current stock list: a budget slider beside six larger bike photos",
      note: "Asks for your budget first, then shows the bikes that fit.",
    },
  },
];

const Version = ({ work }) => {
  const [shown, setShown] = useState("now");
  const [width, height] = work.size;
  return (
    <article className="version">
      <div className="version-head">
        <h3>{work.name}</h3>
        <div className="switch" role="group" aria-label={`${work.name} version`}>
          {[
            ["before", "Before"],
            ["now", "Now"],
          ].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={shown === key} onClick={() => setShown(key)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="version-stack">
        {["before", "now"].map((key) => (
          <img
            key={key}
            src={work[key].src}
            alt={work[key].alt}
            width={width}
            height={height}
            loading="lazy"
            data-shown={shown === key}
            aria-hidden={shown !== key}
          />
        ))}
      </div>
      <p aria-live="polite">{work[shown].note}</p>
    </article>
  );
};

export const Versions = () => (
  <section className="versions" aria-labelledby="versions-title">
    <h2 id="versions-title">Both sites have been redesigned</h2>
    <div className="version-pair">
      {works.map((work) => (
        <Version key={work.name} work={work} />
      ))}
    </div>
  </section>
);
