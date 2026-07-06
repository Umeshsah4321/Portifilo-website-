import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { 
  SiHtml5, SiCss, SiBootstrap, SiJavascript, SiReact,
  SiPython, SiDjango, SiGit, SiGithub, SiPostman
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaServer, FaMobileAlt, FaLightbulb } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      color: '#06B6D4',
      skills: [
        { name: 'HTML5', icon: SiHtml5, color: '#E34F26', percent: 90 },
        { name: 'CSS3', icon: SiCss, color: '#1572B6', percent: 85 },
        { name: 'Bootstrap 5', icon: SiBootstrap, color: '#7952B3', percent: 90 },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', percent: 80 },
        { name: 'React.js', icon: SiReact, color: '#61DAFB', percent: 85 },
      ]
    },
    {
      title: 'Backend',
      color: '#7C3AED',
      skills: [
        { name: 'Python', icon: SiPython, color: '#3776AB', percent: 85 },
        { name: 'Django', icon: SiDjango, color: '#092E20', percent: 80 },
        { name: 'Django REST', icon: FaServer, color: '#A30000', percent: 75 },
      ]
    },
    {
      title: 'Tools',
      color: '#2563EB',
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032', percent: 85 },
        { name: 'GitHub', icon: SiGithub, color: '#ffffff', percent: 90 },
        { name: 'VS Code', icon: VscVscode, color: '#007ACC', percent: 95 },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37', percent: 80 },
      ]
    },
    {
      title: 'Other',
      color: '#10B981',
      skills: [
        { name: 'REST API', icon: FaServer, color: '#ffffff', percent: 85 },
        { name: 'Responsive Design', icon: FaMobileAlt, color: '#ffffff', percent: 95 },
        { name: 'Problem Solving', icon: FaLightbulb, color: '#FACC15', percent: 90 },
      ]
    }
  ];

  const defaultOptions = {
    max: 25,
    perspective: 1000,
    scale: 1.02,
    speed: 1000,
    transition: true,
  };

  return (
    <section id="skills" className="section-padding position-relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-4 fw-bold mb-3">My <span className="text-gradient">Skills</span></h2>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
        </motion.div>

        <Row className="g-4">
          {skillCategories.map((category, catIndex) => (
            <Col lg={6} key={catIndex}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="h-100"
              >
                <div className="glass-card p-4 h-100 position-relative overflow-hidden skill-card-container">
                  {/* Background Glow */}
                  <div className="position-absolute" style={{
                    top: '-50px', right: '-50px', width: '150px', height: '150px',
                    background: category.color, filter: 'blur(80px)', opacity: 0.2, zIndex: 0
                  }}></div>

                  <h3 className="fs-4 fw-bold mb-4 position-relative z-1 d-flex align-items-center gap-2">
                    <span style={{ color: category.color }}>{category.title}</span>
                  </h3>

                  <div className="d-flex flex-column gap-4 position-relative z-1">
                    {category.skills.map((skill, index) => (
                      <Tilt key={index} options={defaultOptions}>
                        <div className="skill-item glass-card p-3" style={{ background: 'rgba(255,255,255,0.02)' }}>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center gap-2">
                              <skill.icon size={24} style={{ color: skill.color }} />
                              <span className="fw-medium">{skill.name}</span>
                            </div>
                            <span className="text-secondary small">{skill.percent}%</span>
                          </div>
                          <div className="progress-container rounded-pill" style={{ height: '8px', background: 'rgba(255,255,255,0.1)' }}>
                            <motion.div
                              className="h-100 rounded-pill"
                              style={{ 
                                background: `linear-gradient(90deg, ${category.color} 0%, var(--accent) 100%)`,
                                width: 0,
                                boxShadow: `0 0 10px ${category.color}`
                              }}
                              whileInView={{ width: `${skill.percent}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.5, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      </Tilt>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .skill-item {
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }
        .skill-item:hover {
          border-color: rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05) !important;
        }
      `}</style>
    </section>
  );
};

export default Skills;
