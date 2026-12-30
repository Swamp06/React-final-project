import React from 'react'
import "./Content.css"
import CardList from '../CardList/CardList'
import DoctorCard from '../DoctorCardList/DoctorList'

export default function Content() {
  return (
    <>
    <div className="banner">
    <div className="banner-content">
      <span className="banner-title">Beautiful homes made for you</span>
      <span className="banner-desc">In oculis quidem se esse admonere interesse enim maxime placeat, facere possimus, omnis. Et quidem faciunt, ut labore et accurate disserendum et harum quidem exercitus quid.</span>
    </div>

    <div className="banner-part">
      <span>See all listings<span>→</span></span>
    </div>
    </div>

    <div className="good-hands-block">
      <div className="good-hands-image">

      </div>
      <div className="good-hands-info">
        <div className="gradient-line"></div>
        <span className="good-hands-title">You’re in good hands</span>
        <span className="good-hands-desc">Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.</span>
        <button>Work with us <span>→</span></button>
      </div>
    </div>

    <div className="find-place">
      <div className="gradient-line"></div>
      <span className="find-place-title">Find your next place to live</span>
      <div className="find-place-filters">
        <div>
          <span>
            Looking for
          </span>  
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.76 7.43989C5.44238 7.44028 5.13998 7.30386 4.93008 7.06549L0.220799 1.71253C-0.0887669 1.3436 -0.0471988 0.79502 0.314423 0.476955C0.676045 0.15889 1.22545 0.187683 1.55184 0.541807L5.66976 5.22277C5.69254 5.24876 5.72543 5.26367 5.76 5.26367C5.79457 5.26367 5.82745 5.24876 5.85024 5.22277L9.96816 0.541807C10.1749 0.295406 10.4989 0.180319 10.8148 0.241082C11.1306 0.301845 11.3888 0.528924 11.4894 0.834448C11.59 1.13997 11.5172 1.47601 11.2992 1.71253L6.59136 7.06357C6.3811 7.30252 6.07829 7.43959 5.76 7.43989Z" fill="black"/>
          </svg>
        </div>
        <div>
          <span>
            Location
          </span>  
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.76 7.43989C5.44238 7.44028 5.13998 7.30386 4.93008 7.06549L0.220799 1.71253C-0.0887669 1.3436 -0.0471988 0.79502 0.314423 0.476955C0.676045 0.15889 1.22545 0.187683 1.55184 0.541807L5.66976 5.22277C5.69254 5.24876 5.72543 5.26367 5.76 5.26367C5.79457 5.26367 5.82745 5.24876 5.85024 5.22277L9.96816 0.541807C10.1749 0.295406 10.4989 0.180319 10.8148 0.241082C11.1306 0.301845 11.3888 0.528924 11.4894 0.834448C11.59 1.13997 11.5172 1.47601 11.2992 1.71253L6.59136 7.06357C6.3811 7.30252 6.07829 7.43959 5.76 7.43989Z" fill="black"/>
          </svg>
        </div>
        <div>
          <span>
            Property Type 
          </span> 
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.76 7.43989C5.44238 7.44028 5.13998 7.30386 4.93008 7.06549L0.220799 1.71253C-0.0887669 1.3436 -0.0471988 0.79502 0.314423 0.476955C0.676045 0.15889 1.22545 0.187683 1.55184 0.541807L5.66976 5.22277C5.69254 5.24876 5.72543 5.26367 5.76 5.26367C5.79457 5.26367 5.82745 5.24876 5.85024 5.22277L9.96816 0.541807C10.1749 0.295406 10.4989 0.180319 10.8148 0.241082C11.1306 0.301845 11.3888 0.528924 11.4894 0.834448C11.59 1.13997 11.5172 1.47601 11.2992 1.71253L6.59136 7.06357C6.3811 7.30252 6.07829 7.43959 5.76 7.43989Z" fill="black"/>
          </svg>
        </div>
        <div>
          <span>
            Price
          </span>  
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.76 7.43989C5.44238 7.44028 5.13998 7.30386 4.93008 7.06549L0.220799 1.71253C-0.0887669 1.3436 -0.0471988 0.79502 0.314423 0.476955C0.676045 0.15889 1.22545 0.187683 1.55184 0.541807L5.66976 5.22277C5.69254 5.24876 5.72543 5.26367 5.76 5.26367C5.79457 5.26367 5.82745 5.24876 5.85024 5.22277L9.96816 0.541807C10.1749 0.295406 10.4989 0.180319 10.8148 0.241082C11.1306 0.301845 11.3888 0.528924 11.4894 0.834448C11.59 1.13997 11.5172 1.47601 11.2992 1.71253L6.59136 7.06357C6.3811 7.30252 6.07829 7.43959 5.76 7.43989Z" fill="black"/>
          </svg>
        </div>
      </div>
    </div>

    
    <CardList/>

    <DoctorCard/>

    <div className="good-hands-block">
      
      <div className="good-hands-info good-hands-info2">
        <div className="gradient-line"></div>
        <span className="good-hands-title">You’re in good hands</span>
        <span className="good-hands-desc">Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.</span>
        <button>Work with us <span>→</span></button>
      </div>
      <div className="good-hands-image2">

      </div>
    </div>

    <div className="good-hands-block3">
      
      <div className="good-hands3-info">
        <div className="gradient-line"></div>
        <span className="good-hands3-title">You’re in good hands</span>
        <span className="good-hands3-desc">Torquatos nostros? quos dolores eos, qui dolorem ipsum per se texit, ne ferae quidem se repellere, idque instituit docere sic: omne animal, simul atque integre iudicante itaque aiunt hanc quasi involuta aperiri, altera occulta quaedam et voluptatem accusantium doloremque.</span>
        <button>Work with us <span>→</span></button>
      </div>
    </div>
    
    <div className="client-desc">
      <div className="gradient-line"></div>
      <span>“Certe, inquam, pertinax non existimant oportere exquisitis rationibus conquisitis de quo enim ipsam. Torquem detraxit hosti et quidem faciunt, ut aut.”</span>
      
    </div>
    <div className="clients">
      <div>
        <img src="./images/Oval.png"/>
        <div>
          <span className="clients-name">Lara Madrigal</span>
          <span className="clients-role">Client</span>
        </div>
      </div>
      <div className="clients-main">
        <img src="./images/Oval.png"/>
        <div >
          <span className="clients-name">Lara Madrigal</span>
          <span className="clients-role">Client</span>
        </div>
      </div>
      <div>
        <img src="./images/Oval.png"/>
        <div>
          <span className="clients-name">Lara Madrigal</span>
          <span className="clients-role">Client</span>
        </div>
      </div>
    </div>
    
    </>
  )
}
