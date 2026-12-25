import anish from "../assets/work/inline-anish.webp";
import bike from "../assets/work/inline-bike.webp";
import momo from "../assets/work/inline-momo.webp";

export const Opening = () => (
  <header className="opening">
    <nav className="menu" aria-label="Main">
      <a className="menu-name" href="/">
        Anish Karki
      </a>
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

    <h1 className="sentence">
      I’m Anish. <img className="inline-face" src={anish} width="600" height="448" alt="" /> I make
      websites for people who sell{" "}
      <a className="to-bikes" href="#supa-auto-link">
        <span>motorbikes</span> <img src={bike} width="760" height="400" alt="" />
      </a>{" "}
      and{" "}
      <a className="to-meat" href="#the-next-protein">
        <span className="whole">plant-based</span> <span>meat</span> <img src={momo} width="760" height="400" alt="" />
      </a>
    </h1>

    <div className="opening-foot">
      <p>Front-end developer and UI designer in Kathmandu.</p>
      <a className="button" href="#contact">
        Contact Anish
      </a>
    </div>
  </header>
);
