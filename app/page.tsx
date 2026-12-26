import Header from "./components/Header";
import Hero from "./components/Hero";
import Statement from "./components/Statement";
import Work from "./components/Work";
import Experience from "./components/Experience";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Experience />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
