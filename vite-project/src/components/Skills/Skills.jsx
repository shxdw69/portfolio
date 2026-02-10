import React from 'react'
import './Skills.css'

const Skills = () => {
  return (
    <div className="skills" id="skills">
      <h1>my Skills</h1>

      <div className="container">

        <div className="box">
          <div className="title">
            <span>HTML</span>
            <span>90%</span>
          </div>
          <div className="bar">
            <div className="p90" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

        <div className="box">
          <div className="title">
            <span>CSS</span>
            <span>80%</span>
          </div>
          <div className="bar">
            <div className="p80" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

        <div className="box">
          <div className="title">
            <span>JavaScript</span>
            <span>70%</span>
          </div>
          <div className="bar">
            <div className="p70" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

        <div className="box">
          <div className="title">
            <span>React</span>
            <span>65%</span>
          </div>
          <div className="bar">
            <div className="p65" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

        <div className="box">
          <div className="title">
            <span>Bootstrap</span>
            <span>75%</span>
          </div>
          <div className="bar">
            <div className="p75" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

        <div className="box">
          <div className="title">
            <span>Media Query</span>
            <span>50%</span>
          </div>
          <div className="bar">
            <div className="p50" data-aos="slide-right" data-aos-duration="1200"></div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Skills
