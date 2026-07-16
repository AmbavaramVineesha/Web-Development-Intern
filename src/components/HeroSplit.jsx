import React from 'react';
import { motion } from 'framer-motion';

const HeroSplit = () => {
  return (
    <section id="home" className="hero-split">
      <div className="split-pane humanoid-pane">
        <motion.div 
          className="pane-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2>Humanoid Robotics</h2>
          <p>Advancing artificial intelligence with human-like agility and intelligence.</p>
          <a href="#humanoid" className="btn btn-blue">Explore Humanoids</a>
        </motion.div>
        <div className="overlay"></div>
      </div>
      
      <div className="split-pane rehab-pane">
        <motion.div 
          className="pane-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2>Rehabilitation Devices</h2>
          <p>Empowering lives through cutting-edge robotic exoskeleton technology.</p>
          <a href="#rehab" className="btn btn-green">Explore Rehab Tech</a>
        </motion.div>
        <div className="overlay"></div>
      </div>
    </section>
  );
};

export default HeroSplit;
