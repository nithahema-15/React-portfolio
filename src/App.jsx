import Nav from "./Components/Nav";
import Home from "./Components/Home";
import About from "./Components/About";
import Skills from "./Components/Skill";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import "./App.css";

function App() {
  return (
    <div className="bg-black text-white min-h-screen bg-fixed">
      <Nav />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App