import React from 'react'
import './About.css'
import my_Photo from './my_photo.jpeg'
import { useState, useEffect } from "react";

const About = () => {

    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const homeSection = document.getElementById("home");

        const observer = new IntersectionObserver(
            (entries) => {
                const isHomeVisible = entries[0].isIntersecting;
                setShowButton(!isHomeVisible);
            },
            { threshold: 0.6 }
        );

        if (homeSection) observer.observe(homeSection);

        return () => {
            if (homeSection) observer.unobserve(homeSection);
        };
    }, []);

    return (
        <div className="about" id="about">
            <div className="heading">
                <h1>About Me</h1>
            </div>

            <div className="container">
                <div className="photo">
                    <img src={my_Photo} alt="My Photo" />
                </div>

                <div className="info">
                    <h1>my journey</h1>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi incidunt repellat at similique ea minima est! Cum nostrum dolor perspiciatis nobis harum animi asperiores quod facere nisi dignissimos aliquid placeat perferendis, accusantium soluta ad sit! Sapiente officiis voluptates obcaecati corrupti accusantium, reiciendis vitae explicabo quia, dignissimos laborum veniam.</p>

                    <div className="box">
                        <div className="feature">
                            <i class="fa-solid fa-lightbulb"></i>
                            <h2>innovative</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.</p>
                        </div>

                        <div className="feature">
                            <i class="fa-solid fa-paintbrush"></i>
                            <h2>dedicated</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.</p>
                        </div>

                        <div className="feature">
                            <i class="fa-solid fa-code"></i>
                            <h2>efficient</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.</p>
                        </div>

                        <div className="feature">
                            <i class="fa-solid fa-gear"></i>
                            <h2>passionate</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.</p>
                        </div>
                    </div>
                </div>
            </div>

            <a href="#Navbar">
                <button
                    className={`up-button ${showButton ? "show" : "hide"}`}
                    onClick={() => {
                        document.getElementById("home").scrollIntoView({
                            behavior: "smooth"
                        });
                    }}
                >
                    <i className="fa-solid fa-arrow-up"></i>
                </button>
            </a>

        </div>
    )
}

export default About