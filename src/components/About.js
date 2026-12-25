import cv from "../assets/img/cv.pdf";
import { PageBuild } from "./PageBuild";

export const About = () => (
  <section className="about" id="about" aria-labelledby="about-title">
    <PageBuild />
    <div className="about-words">
      <h2 id="about-title">I design the pages and write the code</h2>
      <p>
        From 2023 to 2024 I was a UI/UX designer at Audire, where I worked with the team on
        interfaces and responsive website layouts.
      </p>
      <p>
        I design in Figma and Photoshop. I build with HTML, CSS, JavaScript and React, and use
        Bootstrap or Tailwind CSS when they suit the job. I also know some C and C++.
      </p>
      <p>We can talk in Nepali, English or Hindi.</p>
      <a className="link" href={cv} download="Anish-Karki-CV.pdf">
        Download my CV
      </a>
    </div>
  </section>
);
