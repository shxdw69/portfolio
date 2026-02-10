import React from 'react'
import "./Navbar.css"

const Navbar = () => {
    return (
        <div className='navbar' id='Navbar'>
            <h2 className='logo'> <span className='arrow'>&lt;</span> shxdw <span className='arrow'> / &gt;</span> </h2>
            <div className='nav-container'>
                <ul className='nav-menu'>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                </ul>
            <a href="#contact"><button className="nav-connect">Connect with me</button></a>
            </div>
        </div>
    )
}

export default Navbar