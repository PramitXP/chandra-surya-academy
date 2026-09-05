import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Academics from '../components/Academics.jsx';
import Staff from '../components/Staff.jsx';
import Events from '../components/Events.jsx';
import Admissions from '../components/Admissions.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';

/**
 * Home - Public-facing school website page
 * Contains all sections in single-page scroll layout
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Academics />
        <Staff />
        <Events />
        <Admissions />
        <Contact />
      </main>
      <Footer />
    </>
  );
}