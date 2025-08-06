import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <section className="f-wrapper">
        <div className="paddings innerWidth flexCenter f-container">

            {/* lado izquierdo */}
            <div className="flexColStart f-left">
                <img src="../img/logo2.png" alt="" width={120} />

                <span className="secondaryText">
                    Nuestra vision es hacer que las personas <br />
                    tengan el mejor lugar para vivir.
                </span>
            </div>

            <div className="flexColStart f-right">
               <span className="primaryText">Informacion</span>
               <span className="secondaryText">Av. Uruguay Alfonso Ugarte</span>

               <div className="flexCenter f-menu">
                <span>Sedes</span>
                <span>Servicios</span>
                <span>Productos</span>
                <span>Sobre Nosotros</span>
               </div>
            </div>
        </div>
    </section>
  )
}

export default Footer