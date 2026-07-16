import React from 'react'
import Navbar from './components/Navbar'
import HeroSplit from './components/HeroSplit'
import DomainSection from './components/DomainSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSplit />
        
        <DomainSection 
          id="humanoid"
          title="Humanoid Robotics"
          subtitle="The Future of Interaction"
          description="Our humanoid robots are engineered to work alongside humans seamlessly. Integrating state-of-the-art sensory arrays, computer vision, and dynamic balancing systems, they can perform complex tasks in unpredictable environments."
          imageSrc="/humanoid_robot.png"
          imageAlt="High-tech humanoid robot"
          theme="dark"
          accentColor="blue"
          tabsData={[
            { id: 'features', label: 'Features', items: ['Adaptive Machine Learning capabilities', 'High-torque, lightweight actuators', 'Multimodal sensory integration'] },
            { id: 'specs', label: 'Tech Specs', items: ['Battery: 8hrs active use', 'Sensors: LiDAR, 4K Vision', 'Degrees of Freedom: 44 DoF'] },
            { id: 'usecases', label: 'Use Cases', items: ['Hazardous environment operation', 'Advanced research & development', 'Automated logistics'] }
          ]}
        />

        <DomainSection 
          id="rehab"
          title="Rehabilitation Devices"
          subtitle="Restoring Mobility"
          description="Our rehabilitation exoskeletons are designed with both the patient and therapist in mind. Utilizing neuro-responsive feedback and adaptive assistance, our devices accelerate recovery and restore independence to individuals with mobility impairments."
          imageSrc="/rehab_device.png"
          imageAlt="Advanced robotic exoskeleton device"
          theme="dark"
          accentColor="green"
          reverse={true}
          tabsData={[
            { id: 'features', label: 'Features', items: ['Neuro-responsive intent detection', 'Ultra-lightweight carbon fiber frame', 'Real-time biomechanical analysis'] },
            { id: 'clinical', label: 'Clinical', items: ['FDA Approved Class II Medical Device', 'Improves gait symmetry by 40%', 'Compatible with physical therapy protocols'] },
            { id: 'specs', label: 'Specs', items: ['Weight: 12.5 kg', 'Battery: 4hrs continuous walking', 'Sizes: Adjustable (1.5m - 1.9m)'] }
          ]}
        />
        
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
