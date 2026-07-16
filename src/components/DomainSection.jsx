import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DomainSection = ({ 
  id, 
  title, 
  subtitle, 
  description, 
  imageSrc, 
  imageAlt, 
  theme, 
  accentColor, 
  reverse,
  tabsData
}) => {
  const [activeTab, setActiveTab] = useState(tabsData[0].id);
  const activeTabData = tabsData.find(t => t.id === activeTab);

  return (
    <section id={id} className={`domain-section ${theme}-bg`}>
      <div className="container">
        <div className={`domain-content ${reverse ? 'reverse' : ''}`}>
          
          <motion.div 
            className="text-content"
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">{title}</h2>
            <h3 className="subtitle">{subtitle}</h3>
            <p>{description}</p>
            
            <div className="tabs-container">
              <div className="tabs-header">
                {tabsData.map(tab => (
                  <button 
                    key={tab.id}
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''} ${accentColor}-accent`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              
              <div className="tab-content">
                <motion.ul 
                  className="features-list"
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTabData.items.map((item, idx) => (
                    <li key={idx}><span>✦</span> {item}</li>
                  ))}
                </motion.ul>
              </div>
            </div>
            
            <button className={`btn btn-outline-${accentColor}`}>Learn More</button>
          </motion.div>

          <motion.div 
            className={`image-content image-hover-${accentColor}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={imageSrc} alt={imageAlt} />
            <div className={`glow-bg ${accentColor}-glow`}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default DomainSection;
