import React from 'react'
import './Projects.css'

const Projects = () => {
  return (
    <div className='projects' id ='projects'>
        <h1> my Projects</h1>
      <div className="projects-container">
        <div className="project-card">
          <h2>1</h2>
          {/* <p>Description of Project 1</p> */}
          <img src="https://img.freepik.com/free-vector/gradient-product-card-template_23-2149656335.jpg" alt="" />
        </div>
        <div className="project-card">
          <h2>2</h2>
          {/* <p>Description of Project 2</p> */}
          <img src="https://img.freepik.com/free-psd/gradient-technology-template_23-2149951963.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
        </div>
        <div className="project-card">
          <h2>3</h2>
          {/* <p>Description of Project 3</p> */}
          <img src="https://img.freepik.com/free-psd/video-gaming-social-media-promo-template-with-gradient-geometric-forms_23-2149708571.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
        </div>
        <div className="project-card">
          <h2>4</h2>
          {/* <p>Description of Project 4</p> */}
          <img src="https://img.freepik.com/free-psd/restaurant-template-design_23-2150954091.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
        </div>
        <div className="project-card">
          <h2>5</h2>
          {/* <p>Description of Project 5</p> */}
          <img src="https://img.freepik.com/free-psd/web-template-burger-restaurant_23-2148485059.jpg?semt=ais_user_personalization&w=740&q=80" alt="" />
        </div>
        <div className="project-card">
          <h2>6</h2>
          {/* <p>Description of Project 6</p> */}
          <img src="https://slidechef.net/wp-content/uploads/2021/12/Free-Amazon-Cover-Image.jpg" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Projects