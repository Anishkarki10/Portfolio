const links = [
  ["GitHub", "https://github.com/Anishkarki10"],
  ["LinkedIn", "https://www.linkedin.com/in/anish-karki-aaa926337/"],
  ["Instagram", "https://www.instagram.com/anish.karki.101/"],
  ["Facebook", "https://www.facebook.com/anish.karki.0/"],
];

export const Footer = () => (
  <footer className="footer">
    <p>© 2026 Anish Karki, Kathmandu</p>
    <ul>
      {links.map(([name, url]) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </li>
      ))}
    </ul>
  </footer>
);
