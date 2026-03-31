import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
          <div 
          options= {{ 
            max: 45, scale: 1, speed: 450
          }} 
          className="bg-tertiary rounded-[20px] py-5 px-12 flex flex-col items-center justify-evenly min-h-[280px]"> 
            <img src={icon} alt={title} className='w-16 h-16 object-contain'/>
            <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
          </div>
      </motion.div>
    </Tilt>
  )
}

const About = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview</h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I am a cyber security enthusiast with a passion for technology. I am a self-taught developer with experience in  cyber security and cloud computing. I have a strong foundation in programming and computer science. I am proficient in Python. I have experience with penetration testing, incident response, and threat hunting. I have experience with AWS, Azure, and GCP. I am a quick learner and a problem solver. I am a team player and a good communicator. I am passionate about cyber security and technology. I am always looking for new challenges and opportunities to learn and grow.
    </motion.p>

    <div className="mt-20 flex flex-wrap gap-10">
      {services.map((service, index) => (
        <ServiceCard key = {service.title} index={index} {...service} />
      ))}
    </div>
    </>
  )
}

export default SectionWrapper(About, "about")