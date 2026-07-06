import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { FaUserAlt, FaMapMarkerAlt, FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const About = () => {
  const infoCards = [
    { icon: FaUserAlt, title: 'Name', value: 'Umesh Sah' },
    { icon: FaBriefcase, title: 'Profession', value: 'Full Stack Developer' },
    { icon: FaMapMarkerAlt, title: 'Location', value: 'Nepal' },
    { icon: FaBriefcase, title: 'Experience', value: 'Fresher' },
    { icon: FaGraduationCap, title: 'Education', value: 'Software Engineer' },
  ];

  const defaultOptions = {
    reverse: false,  // reverse the tilt direction
    max: 15,         // max tilt rotation (degrees)
    perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
    scale: 1.05,     // 2 = 200%, 1.5 = 150%, etc..
    speed: 1000,     // Speed of the enter/exit transition
    transition: true,    // Set a transition on enter/exit.
    axis: null,      // What axis should be disabled. Can be X or Y.
    reset: true,     // If the tilt effect has to be reset on exit.
    easing: "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
  };

  return (
    <section id="about" className="section-padding position-relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-4 fw-bold mb-3">About <span className="text-gradient">Me</span></h2>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
        </motion.div>

        <Row className="align-items-center">
          {/* Left Column: Image Card */}
          <Col lg={5} className="mb-5 mb-lg-0">
            <Tilt options={defaultOptions} className="w-100 h-100">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card p-2 position-relative overflow-hidden"
                style={{ height: '450px' }}
              >
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(45deg, rgba(37, 99, 235, 0.2), rgba(124, 58, 237, 0.2))', zIndex: 1 }}></div>
                <div className="w-100 h-100 rounded d-flex align-items-center justify-content-center" style={{ zIndex: 2, position: 'relative', overflow: 'hidden' }}>
                    <div className="oval-3d" style={{ width: '360px', height: '360px' }}>
                      <img src="/hero.jpeg" alt="Umesh Sah - Full Stack Developer" />
                    </div>
                </div>
              </motion.div>
            </Tilt>
          </Col>

          {/* Right Column: Description and Cards */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="fs-5 mb-4 p-4 glass-card lh-lg">
                "My name is <strong className="text-primary">Umesh Sah</strong>. I am a passionate Full Stack Developer specializing in React.js and Django. I enjoy building responsive, scalable, and user-friendly web applications. I continuously improve my skills by creating practical projects and learning modern technologies."
              </p>

              <Row className="g-4 mt-2">
                {infoCards.map((item, index) => (
                  <Col md={6} key={index}>
                    <motion.div 
                      className="glass-card p-3 d-flex align-items-center gap-3 h-100"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(37, 99, 235, 0.2)' }}
                    >
                      <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: '50px', height: '50px', background: 'rgba(37, 99, 235, 0.1)' }}>
                        <item.icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <h6 className="mb-1 text-secondary fs-6">{item.title}</h6>
                        <h5 className="mb-0 fw-bold fs-5">{item.value}</h5>
                      </div>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
