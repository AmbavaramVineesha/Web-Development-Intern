import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Shape the Future?</h2>
          <p>Contact our engineering team to discuss partnerships or inquiries.</p>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="4" required></textarea>
            </div>
            <button type="submit" className="btn btn-white" disabled={status === 'submitting'}>
              {status === 'idle' && 'Get in Touch'}
              {status === 'submitting' && 'Sending...'}
              {status === 'success' && 'Message Sent!'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
