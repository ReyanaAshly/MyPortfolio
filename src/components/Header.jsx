import {useEffect, useState} from "react";

const Header = ({ activeSection }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="logo">
                    <h4 className="logo-highlight">R</h4>
                    <span>eyana</span>
                </div>
                <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? '✕' : '☰'}
                </button>
                <nav className={`nav ${menuOpen ? 'active' : ''}`}>
                    <a
                        href="#profile"
                        className={activeSection === 'profile' ? 'active' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Profile
                    </a>
                    <a
                        href="#skills"
                        className={activeSection === 'skills' ? 'active' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Skills
                    </a>
                    <a
                        href="#about"
                        className={activeSection === 'about' ? 'active' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </a>
                    <a
                        href="#contact"
                        className={activeSection === 'contact' ? 'active' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </a>
                </nav>
            </div>
        </header>
    );
};
export default Header;