import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className='contact' id='contact'>
      <h1>Get in touch</h1>

      <div className='contact-container'>
        <div className='left'>
          <h2>Let's talk!</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam, tempora facere numquam voluptatibus ipsam ex excepturi, perspiciatis accusantium, quibusdam recusandae magni a necessitatibus! Iste quos repellendus vitae molestiae saepe quidem?</p>
          <div className='contact-info'><i className="fa-solid fa-envelope"></i> Mahimnajoshi9862@gmail.com</div>
          <div className='contact-info'><i className="fa-solid fa-phone"></i> +91 7698693918</div>
          <div className='contact-info'><i className="fa-solid fa-location-dot"></i> India</div>
        </div>

        <div className='right'>
          <form action="">
            <input type="text" placeholder='Your Name' />
            <input type="email" placeholder='Your Email' />
            <input type="text" placeholder='Subject' />
            <textarea placeholder='Your Message'></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

    </div>
  )
}

export default Contact