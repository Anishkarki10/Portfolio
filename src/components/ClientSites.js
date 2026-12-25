import supaPage from "../assets/work/supa-page.webp";
import supaPhone from "../assets/work/supa-phone.webp";
import supaCompare from "../assets/work/supa-compare.webp";
import proteinHero from "../assets/work/protein-hero.webp";
import proteinPack from "../assets/work/protein-pack.webp";
import proteinMomo from "../assets/work/protein-momo.webp";
import proteinFacts from "../assets/work/protein-facts.webp";

export const SupaAutoLink = () => (
  <div id="work">
    <section className="supa" id="supa-auto-link" aria-labelledby="supa-title">
      <div className="supa-intro">
        <h2 id="supa-title">Supa Auto Link</h2>
        <p>
          A second-hand motorbike showroom in Nayabazar. Buyers check the price, kilometres and
          condition online, then come and see the bike.
        </p>
        <a className="link" href="https://www.supaautolink.com.np/" target="_blank" rel="noopener noreferrer">
          Visit supaautolink.com.np
        </a>
      </div>

      <figure className="supa-page">
        <div
          className="scroller"
          tabIndex={0}
          role="region"
          aria-label="Supa Auto Link home page. Scroll to see more."
        >
          <img
            src={supaPage}
            width="1440"
            height="2280"
            alt="Home page with a large Yamaha R15, then a budget slider next to six bikes with prices"
          />
        </div>
        <figcaption>Scroll inside the picture to move down the home page.</figcaption>
      </figure>

      <img
        className="supa-phone"
        src={supaPhone}
        width="600"
        height="1298"
        loading="lazy"
        alt="The budget slider and bike list on a phone, with call and WhatsApp buttons at the bottom"
      />
    </section>

    <section className="compare" aria-labelledby="compare-title">
      <div>
        <h2 id="compare-title">Two bikes, side by side</h2>
        <p>
          Pick any two in stock. The page says in one sentence which costs less and which has done
          fewer kilometres.
        </p>
      </div>
      <img
        src={supaCompare}
        width="1300"
        height="900"
        loading="lazy"
        alt="Comparison of an R15v1 and an Fz250 by price, kilometres, year, engine, owners, gears and condition"
      />
    </section>
  </div>
);

const phones = [
  { src: proteinHero, caption: "What it is", alt: "Phone screen: Plant-based meat, made in Nepal, above a bowl of curry" },
  { src: proteinPack, caption: "What it costs", alt: "Phone screen: a Protein Loaf pack with its price and buttons to buy" },
  { src: proteinMomo, caption: "What to cook", alt: "Phone screen: One loaf, 12 dishes, with momo selected" },
  { src: proteinFacts, caption: "What’s in it", alt: "Phone screen: 21.37 g protein in every 100 g of Protein Loaf" },
];

export const NextProtein = () => (
  <section className="protein" id="the-next-protein" aria-labelledby="protein-title">
    <div className="protein-intro">
      <h2 id="protein-title">The Next Protein Nepal</h2>
      <p>
        A shop for plant-based meat made in Lalitpur. On a phone, the home page
        answers four questions in order.
      </p>
      <a className="link" href="https://www.thenextproteinepal.com/" target="_blank" rel="noopener noreferrer">
        Visit thenextproteinepal.com
      </a>
    </div>
    <ol className="phones" tabIndex={0} aria-label="Four phone screens from the home page">
      {phones.map(({ src, caption, alt }) => (
        <li key={caption}>
          <p>{caption}</p>
          <img src={src} width="600" height="1298" loading="lazy" alt={alt} />
        </li>
      ))}
    </ol>
  </section>
);
