import cafe from "../assets/work/anish-cafe.webp";

export const OpeningEveryone = () => (
  <header className="everyone">
    <nav className="menu" aria-label="Main">
      <a className="menu-name" href="/">
        Anish Karki
      </a>
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

    <h1>
      I make websites <span>for everyone</span>
    </h1>

    <div className="everyone-words">
      <p>
        I’m a front-end developer and UI designer in Kathmandu. So far I’ve worked for{" "}
        <a href="#supa-auto-link">a motorbike showroom</a> and{" "}
        <a href="#the-next-protein">a plant-based food brand</a>. Shops, schools, cafés and people
        with an idea are all welcome.
      </p>
      <a className="button" href="#contact">
        Contact Anish
      </a>
    </div>

    <img
      src={cafe}
      width="1500"
      height="2234"
      alt="Anish Karki working on a laptop at a café table"
    />
  </header>
);
