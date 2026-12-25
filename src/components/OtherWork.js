import { useState } from "react";
import weather from "../assets/work/weather.webp";
import qr from "../assets/work/qr.webp";
import shop from "../assets/work/shop.webp";
import burger from "../assets/work/burger.webp";
import ngo from "../assets/work/ngo.webp";

const projects = [
  {
    name: "Tasty Burger",
    text: "A food ordering site in React.",
    img: burger,
    size: [1100, 582],
    url: "https://github.com/Anishkarki10/Food-Ordering-App",
    action: "Read the code",
  },
  {
    name: "AK-Shop",
    text: "A practice store with a cart and a light and dark theme.",
    img: shop,
    size: [1100, 564],
    url: "https://anishkarki10.github.io/Ak-store/",
    action: "Open the store",
  },
  {
    name: "Weather",
    text: "Type a city to get its temperature, humidity and wind.",
    img: weather,
    size: [1100, 568],
    url: "https://anishkarki10.github.io/Weather/",
    action: "Check a city",
  },
  {
    name: "QR codes",
    text: "Turns a link or a line of text into a QR code.",
    img: qr,
    size: [1100, 578],
    url: "https://anishkarki10.github.io/QR-Code-Generator/",
    action: "Make a code",
  },
  {
    name: "NGO Federation",
    text: "A practice rebuild of the NGO Federation of Nepal’s home page. Not their official site.",
    img: ngo,
    size: [1100, 564],
    url: "https://anishkarki10.github.io/ingo/",
    action: "See the rebuild",
  },
];

export const OtherWork = () => {
  const [active, setActive] = useState(0);
  const current = projects[active];
  return (
    <section className="other" aria-labelledby="other-title">
      <h2 id="other-title">Practice projects</h2>
      <div className="other-body">
        <div className="other-preview" aria-hidden="true">
          <img src={current.img} width={current.size[0]} height={current.size[1]} loading="lazy" alt="" />
        </div>
        <ul>
          {projects.map((project, index) => (
            <li
              key={project.name}
              data-active={index === active}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img src={project.img} width={project.size[0]} height={project.size[1]} loading="lazy" alt="" />
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <a
                className="link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.action}: ${project.name}`}
              >
                {project.action}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
