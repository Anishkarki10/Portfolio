import { useRef, useState } from "react";
import react from "../assets/work/cert-react.webp";
import advanced from "../assets/work/cert-advanced.webp";
import web from "../assets/work/cert-web.webp";
import c from "../assets/work/cert-c.webp";

const certificates = [
  {
    name: "Meta React",
    detail: "Two-course specialization by Meta on Coursera, July 2025",
    img: react,
    size: [1500, 1160],
    verify: "https://coursera.org/verify/specialization/88HJNOAU9FXX",
  },
  {
    name: "Advanced React",
    detail: "Course by Meta on Coursera, July 2025",
    img: advanced,
    size: [1500, 1160],
    verify: "https://coursera.org/verify/IDYOQKIXZ5CJ",
  },
  {
    name: "Web Design",
    detail: "90 hours at Broadway Infosys, February to April 2024",
    img: web,
    size: [1080, 786],
  },
  {
    name: "C and C++",
    detail: "68 hours at Broadway Infosys, July to September 2023",
    img: c,
    size: [1080, 778],
  },
];

export const Certificates = () => {
  const dialog = useRef(null);
  const [open, setOpen] = useState(certificates[0]);

  const show = (certificate) => {
    setOpen(certificate);
    dialog.current.showModal();
  };

  return (
    <section className="certificates" aria-labelledby="certificates-title">
      <h2 id="certificates-title">Courses I’ve finished</h2>
      <ul>
        {certificates.map((certificate) => (
          <li key={certificate.name}>
            <h3>{certificate.name}</h3>
            <p>{certificate.detail}</p>
            <button
              type="button"
              className="link"
              aria-label={`View certificate: ${certificate.name}`}
              onClick={() => show(certificate)}
            >
              View certificate
            </button>
          </li>
        ))}
      </ul>
      {/* A click on the backdrop lands on the dialog element itself. */}
      <dialog
        ref={dialog}
        aria-label={`${open.name} certificate`}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className="certificate">
          <img
            src={open.img}
            width={open.size[0]}
            height={open.size[1]}
            loading="lazy"
            alt={`${open.name} certificate awarded to Anish Karki`}
          />
          <div className="certificate-actions">
            {open.verify && (
              <a className="link" href={open.verify} target="_blank" rel="noopener noreferrer">
                Verify on Coursera
              </a>
            )}
            <button type="button" className="button" onClick={() => dialog.current.close()}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
};
