import "./App.css";
// Two openings to choose from: OpeningEveryone, or Opening (motorbikes and plant-based meat).
import { OpeningEveryone } from "./components/OpeningEveryone";
import { SupaAutoLink, NextProtein } from "./components/ClientSites";
import { Versions } from "./components/Versions";
import { Game } from "./components/Game";
import { OtherWork } from "./components/OtherWork";
import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <OpeningEveryone />
      <main>
        <SupaAutoLink />
        <NextProtein />
        <Versions />
        <Game />
        <OtherWork />
        <About />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
