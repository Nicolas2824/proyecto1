import React from 'react'
import './Header.css'
const Header = () => {
  return (
    <section className="h-wrapper">
        <div className="flexCenter paddings innerWidth h-container">
          
            <img src="../img/logo.png" alt="logo" width={100} />

            <div className="flexCenter h-menu">
                <a 
                   href="#"
                >
                    Residencias
                </a>
                <a href="#">Precios</a>
                <a href="#">Contáctanos</a>
                <a href="#">Iniciar compra</a>
                <button className="button">
                <a href="#">Regístrate</a>
                </button>
            </div>
        </div>
    </section>
  );
};

export default Header;