import React from 'react'
import './Hero.css';
import {HiLocationMarker} from 'react-icons/hi';
import CountUp from "react-countup";
const Hero = () => {
  return (
   <section className="hero-wrapper">
    <div className="paddings innerWidth flexCenter hero-container">

        {/*Lado izquierdo*/}
     <div className="flexColStart hero-left">
        <div className="hero-title">
            <div className="orange-circle"/>
            <h1>
                Descubre <br/>
                Las Mejores <br/>Propiedades
            </h1>
        </div>

        <div className="flexColStart hero-des">
            <span className="secondaryText">Encuentra una variedad de hogares que se adapten a ti</span>
            <span className="secondaryText">Olvídate de todas las dificultades para encontrar una casa propia</span>
        </div>

        <div className="flexCenter search-bar">
            <HiLocationMarker color="var(--blue)" size={25}/>
            <input type="text" />
            <button className="button">Buscar</button>
        </div>

        <div className="flexCenter stats">
            <div className="flexColCenter stat">
                <span>
                    <CountUp start={8800} end={9000} duration={4}/>
                    <span>+</span>
                    </span>
                    <span className="secondaryText">Hogares Premium</span>    
            </div>

            <div className="flexColCenter stat">
                <span>
                    <CountUp start={1950} end={2000} duration={4}/>
                    <span>+</span>
                    </span><span className="secondaryText">
                        Clientes satisfechos
                    </span>
            </div>

            <div className="flexColCenter stat">
                <span>
                    <CountUp end={28}/>
                    <span>+</span>
                    </span>
                    <span className="secondaryText">Mansiones vendidas</span>    
            </div>
        </div>
     </div>
    {/*Lado derecho*/}
     <div className=" flexCenter hero-right">
        <div className="image-container">
            <img src="../img/hero.png" alt="" />
        </div>
     </div>
    </div>
   </section>
  )
}

export default Hero