import { useEffect, useRef } from 'react';
// using hero.jpeg from public folder
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaDownload, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  const typedElement = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedElement.current, {
      strings: [
        'Full Stack Developer',
        'React.js Developer',
        'Django Developer',
        'Frontend Developer',
        'Backend Developer'
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center position-relative overflow-hidden pt-5">
      {/* Background elements are handled by particles in Home component, we just need local floating elements */}
      
      <Container className="position-relative z-1 pt-5">
        <Row className="align-items-center flex-column-reverse flex-lg-row">
          
          {/* Left Side: Text */}
          <Col lg={6} className="mt-5 mt-lg-0 text-center text-lg-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="fs-3 text-secondary mb-2">Hi, I'm</h2>
              <h1 className="display-3 fw-bold mb-3 text-gradient">
                Umesh Sah
              </h1>
              <h2 className="fs-4 mb-4" style={{ height: '35px' }}>
                <span ref={typedElement} className="fw-medium"></span>
              </h2>
              
              <p className="fs-5 text-secondary mb-5" style={{ maxWidth: '500px', margin: '0 auto' }}>
                A passionate Full Stack Developer who builds responsive, scalable, and modern web applications using React.js and Django.
              </p>
              
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start mb-5">
                <a href="#resume" className="btn btn-premium">
                  <FaDownload /> Download Resume
                </a>
                <a href="#contact" className="btn btn-outline-premium">
                  <FaEnvelope /> Contact Me
                </a>
              </div>
              
              <div className="d-flex gap-4 justify-content-center justify-content-lg-start">
                {[
                  { Icon: FaGithub, href: 'https://github.com/Umeshsah4321' },
                  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/umesh-sah-006064320' },
                  { Icon: FaFacebook, href: 'https://www.facebook.com/share/15x4JuP4HiF/' },
                  { Icon: FaInstagram, href: 'https://www.instagram.com/umesh948784?igsh=Nm01dXNidTZnODZl' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary fs-4 social-icon"
                    whileHover={{ scale: 1.2, color: 'var(--primary)', y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <social.Icon />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </Col>
          
          {/* Right Side: Image and 3D effects */}
          <Col lg={6} className="mb-5 mb-lg-0 position-relative">
            <motion.div 
              className="position-relative d-flex justify-content-center align-items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Rotating Gradient Ring */}
              <div className="position-absolute rounded-circle rotating-ring" 
                   style={{ width: '380px', height: '380px', background: 'linear-gradient(45deg, var(--primary), var(--secondary), var(--accent))', filter: 'blur(10px)', opacity: 0.7 }}>
              </div>
              
              {/* Profile Image Container (oval 3D) */}
              <div className="position-relative oval-3d glow-effect" 
                   style={{ width: '380px', height: '340px', zIndex: 5 }}>
                <img 
                  src="/hero.jpeg" 
                  alt="Umesh Sah" 
                />
              </div>

              {/* Floating tech icons removed to show only the hero image */}
            </motion.div>
          </Col>
        </Row>
      </Container>

      <style>{`
        @keyframes rotate-ring {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .rotating-ring {
          animation: rotate-ring 10s linear infinite;
        }
        .social-icon {
          transition: color 0.3s ease;
        }
        .social-icon:hover {
          color: var(--primary) !important;
        }
      `}</style>
    </section>
  );
};

export default Hero;
