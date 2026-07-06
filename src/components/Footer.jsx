import { Container } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-nav py-4 mt-5">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="text-center text-md-start">
            <h5 className="mb-1 fw-bold text-gradient">Umesh Sah</h5>
            <p className="text-secondary mb-0 small">Full Stack Developer</p>
          </div>
          
          <div className="text-center">
            <p className="text-secondary mb-0 small d-flex align-items-center justify-content-center gap-1">
              Made with <FaHeart className="text-danger" /> using React.js, Bootstrap, and Django.
            </p>
            <p className="text-secondary mb-0 small mt-1">
              &copy; {currentYear > 2026 ? currentYear : 2026} Umesh Sah. All rights reserved.
            </p>
          </div>
          
          <div className="d-flex gap-3">
            {[
            { Icon: FaGithub, href: 'https://github.com/Umeshsah4321' },
              { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/umesh-sah-006064320' },
              { Icon: FaFacebook, href: 'https://www.facebook.com/share/15x4JuP4HiF/' },
              { Icon: FaInstagram, href: 'https://www.instagram.com/umesh948784?igsh=Nm01dXNidTZnODZl' }
            ].map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary fs-5 social-icon-footer"
              >
                <social.Icon />
              </a>
            ))}
          </div>
        </div>
      </Container>
      <style>{`
        .social-icon-footer {
          transition: all 0.3s ease;
        }
        .social-icon-footer:hover {
          color: var(--primary) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
