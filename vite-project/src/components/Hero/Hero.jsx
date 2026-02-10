import React from 'react';
import './Hero.css';
import profilePic from './profilePic.jpg';
import Txt_animation from './txt_animation.jsx';

const Hero = () => {
    return (
        <div className="hero" id="home">
            <div className="container">

                <div className="hero-text">
                    <h3>Mahimna Joshi</h3>

                    <div className='animation'>
                        <Txt_animation
                            text="Front-End Developer"
                            speed={70}
                            sequential
                            animateOn="view"
                            className="revealed"
                            parentClassName="all-letters"
                            encryptedClassName="encrypted"
                        />
                    </div>

                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. quidem totam dolor voluptatem voluptatibus assumenda accusamus rem similique quam possimus blanditiis explicabo nam quibusdam.</p>

                    <a href="/my_cv.pdf" download="my_cv.pdf">
                        <button className="contact-button">Download CV</button>
                    </a>
                </div>

                <div className="hero-image">
                    <img className="profilePic" src={profilePic} alt="profile" />
                </div>

            </div>
        </div>
    );
};

export default Hero;
