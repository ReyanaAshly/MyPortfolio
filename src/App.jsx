import {useEffect, useState} from 'react'
import Header from './components/Header.jsx'
import Profile from './components/Profile.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'


function App() {
    const [activeSection, setActiveSection] = useState('profile');
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);

            const sections = ['profile', 'skills', 'about', 'contact'];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  return (
      <div className="app">
          <Header activeSection={activeSection} />

          <main>
              <Profile/>

              <Skills/>

              <About/>

              <Contact/>

          </main>

          <Footer />

          <button
              className={`scroll-top ${showScrollTop ? 'visible' : ''}`}
              onClick={scrollToTop}
              aria-label="Scroll to top"
          >
              ↑
          </button>
      </div>
  );
}

export default App
