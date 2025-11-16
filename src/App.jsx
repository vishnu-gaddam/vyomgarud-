
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto">
        <About />
        <Capabilities />
        <Highlights />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
