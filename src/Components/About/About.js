import React from 'react'
import people from '../Content/people.png'
import './About.css'

export default function About() {
  return (
    <div className='about'>
      <h1>About us</h1>

      <div className='about-story'>
        <img src={people} />
        <div>
          <h2>Who we are</h2>
          <p>We are a small team of real estate agents who believe that finding a home should be simple and calm.</p>
          <p>We listen to what you need, pick suitable options and take care of the paperwork.</p>
        </div>
      </div>

      <div className='about-values'>
        <div>
          <h3>Honest prices</h3>
          <p>You know the full cost before signing anything.</p>
        </div>
        <div>
          <h3>Checked homes</h3>
          <p>We inspect every property before listing it.</p>
        </div>
        <div>
          <h3>Full support</h3>
          <p>We stay with you until you get the keys.</p>
        </div>
      </div>
    </div>
  )
}
