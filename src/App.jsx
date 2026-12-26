import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Film from "./components/Film";
import More from "./components/More";
import Fixes from "./components/Fixes";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Film />
        <More />
        <Fixes />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
