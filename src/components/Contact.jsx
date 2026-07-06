import { useState, useRef } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import emailjs from 'emailjs-com';

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Using environment variables for EmailJS config
    // Ensure you create a .env file with VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
    const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hameshsah213@gmail.com';

    // Basic config validation to provide helpful feedback during development
    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS not configured. Falling back to mail client.');
      // Fallback: open user's mail client with prefilled values
      try {
        // contactEmail default is set above; use it for mailto fallback as well
        // const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hameshsah213@gmail.com';
        const formData = new FormData(formRef.current);
        const name = formData.get('user_name') || '';
        const fromEmail = formData.get('user_email') || '';
        const subject = formData.get('subject') || 'Contact from website';
        const message = formData.get('message') || '';

        const bodyLines = [
          `Name: ${name}`,
          `Email: ${fromEmail}`,
          '',
          message,
        ];
        const body = bodyLines.join('\n');
        const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // open mail client
        window.location.href = mailto;

        setIsSubmitting(false);
        // Do not show a UI alert for the mailto fallback — simply open mail client
      } catch (err) {
        console.error('Fallback mail failed', err);
        setIsSubmitting(false);
        setSubmitStatus('config');
        setTimeout(() => setSubmitStatus(null), 7000);
      }
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        console.log('Success:', result.text || result.status || result);
        setIsSubmitting(false);
        setSubmitStatus('success');
        formRef.current.reset();
          
        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .catch((error) => {
        // emailjs error shape can vary, show useful info in console
        console.error('Email send error:', error?.text || error?.message || error);
        setIsSubmitting(false);
        setSubmitStatus('error');
          
        // Clear error message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="section-padding position-relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-4 fw-bold mb-3">Get In <span className="text-gradient">Touch</span></h2>
          <div className="mx-auto" style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
          <p className="mt-4 text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Have a project in mind or want to discuss opportunities? Send me a message and I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <Row className="justify-content-center">
          <Col lg={8}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-4 p-md-5 position-relative overflow-hidden"
            >
              {/* Decorative elements */}
              <div className="position-absolute rounded-circle glow-effect" style={{ top: '-10%', left: '-5%', width: '200px', height: '200px', background: 'rgba(37, 99, 235, 0.1)', zIndex: 0 }}></div>
              <div className="position-absolute rounded-circle glow-effect" style={{ bottom: '-10%', right: '-5%', width: '200px', height: '200px', background: 'rgba(124, 58, 237, 0.1)', zIndex: 0 }}></div>

              <div className="position-relative z-1">
                {submitStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="alert alert-success bg-transparent border-success text-success d-flex align-items-center gap-2"
                  >
                    <FaCheckCircle /> Thank you! Your message has been sent successfully.
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="alert alert-danger bg-transparent border-danger text-danger d-flex align-items-center gap-2"
                  >
                    <FaExclamationCircle /> Oops! Something went wrong. Please try again later.
                  </motion.div>
                )}

                {submitStatus === 'config' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="alert alert-warning bg-transparent border-warning text-warning d-flex align-items-center gap-2"
                  >
                    <FaExclamationCircle /> Email service not configured. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to a `.env` file at the project root and restart the dev server.
                  </motion.div>
                )}
                        {/* mailto fallback alert removed */}

                <Form ref={formRef} onSubmit={handleSubmit}>
                  {/* Hidden recipient field so EmailJS templates can use it */}
                  <input type="hidden" name="to_email" value={import.meta.env.VITE_CONTACT_EMAIL || 'hameshsah213@gmail.com'} />
                  <Row className="g-4">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-secondary fw-medium">Full Name</Form.Label>
                        <Form.Control 
                          type="text" 
                          name="user_name" 
                          required 
                          placeholder="John Doe"
                          className="custom-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-secondary fw-medium">Email Address</Form.Label>
                        <Form.Control 
                          type="email" 
                          name="user_email" 
                          required 
                          placeholder="john@example.com"
                          className="custom-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="text-secondary fw-medium">Subject</Form.Label>
                        <Form.Control 
                          type="text" 
                          name="subject" 
                          required 
                          placeholder="Project Discussion"
                          className="custom-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="text-secondary fw-medium">Message</Form.Label>
                        <Form.Control 
                          as="textarea" 
                          name="message" 
                          rows={5} 
                          required 
                          placeholder="Hello Umesh, I would like to..."
                          className="custom-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12} className="text-center mt-4">
                      <button 
                        type="submit" 
                        className="btn btn-premium w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <FaPaperPlane /> Send Message
                          </>
                        )}
                      </button>
                    </Col>
                  </Row>
                </Form>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      
      <style>{`
        .custom-input {
          background: rgba(255, 255, 255, 0.03) !important;
          border: 1px solid var(--glass-border) !important;
          color: var(--text-primary) !important;
          padding: 12px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        [data-theme="light"] .custom-input {
          background: rgba(0, 0, 0, 0.03) !important;
        }
        .custom-input:focus {
          background: rgba(255, 255, 255, 0.05) !important;
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 0.25rem rgba(37, 99, 235, 0.25) !important;
        }
        .custom-input::placeholder {
          color: rgba(148, 163, 184, 0.5);
        }
      `}</style>
    </section>
  );
};

export default Contact;
