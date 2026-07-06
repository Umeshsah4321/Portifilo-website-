import { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { motion } from 'framer-motion';
import DarkModeToggle from './DarkModeToggle';

const AppNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setExpanded(false);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={(isOpen) => setExpanded(isOpen)}
      className={`transition-all duration-300 ${scrolled ? 'glass-nav py-2' : 'py-3'}`}
      style={{ transition: 'all 0.3s ease-in-out', zIndex: 1000 }}
    >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4 text-gradient">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Umesh<span style={{ color: 'var(--text-primary)' }}>.dev</span>
          </motion.div>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none">
          <span className="navbar-toggler-icon" style={{ filter: 'var(--theme-toggler-filter, invert(1))' }}></span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-3">
            {['Home', 'About', 'Skills', 'Contact'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Nav.Link 
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                  className="fw-medium px-3 position-relative nav-link-custom"
                >
                  {item}
                </Nav.Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="ms-lg-3"
            >
              <DarkModeToggle />
            </motion.div>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <style>{`
        .nav-link-custom {
          color: var(--text-primary) !important;
          transition: color 0.3s ease;
        }
        .nav-link-custom:hover {
          color: var(--primary) !important;
        }
        .nav-link-custom::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 50%;
          background: linear-gradient(to right, var(--primary), var(--accent));
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        .nav-link-custom:hover::after {
          width: 80%;
        }
        [data-theme="light"] .navbar-toggler-icon {
          filter: none !important;
        }
      `}</style>
    </Navbar>
  );
};

export default AppNavbar;
