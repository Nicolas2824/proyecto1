import React from 'react'
import './Contact.css'
import { MdCall } from 'react-icons/md'
import { BsFillChatDotsFill } from 'react-icons/bs'
import { HiChatBubbleBottomCenter } from 'react-icons/hi2'
const Contact = () => {
  return (
    <section className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        {/*lado izquierdo*/}
        <div className="flexColStart c-left">
          <span className="orangeText">Nuestros contactos</span>
          <span className="primaryText">Fácil de contactarnos</span>
          <span className="secondaryText">Siempre estamos listos para ayudarte en cualquier duda que tengas, tenemos varios
            medios para que te comuniques con nuestros asesores.</span>
          
           <div className="flexColStart contactModes">
            {/* primera flecha */ }
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <MdCall size={25}/>
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Telefono</span>
                    <span className="secondaryText">+51 923 495 571</span>
                  </div>
                </div>
                <div className="flexCenter button">Llama ahora</div>
              </div>

              {/* mode secundario */}
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <BsFillChatDotsFill size={25}/>
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Chat</span>
                    <span className="secondaryText">+51 923 495 571</span>
                  </div>
                </div>
                <div className="flexCenter button">Escríbenos ahora</div>
              </div>
            </div>

            {/* segunda flecha */}
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <BsFillChatDotsFill size={25}/>
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Video-llamada</span>
                    <span className="secondaryText">+51 923 495 571</span>
                  </div>
                </div>
                <div className="flexCenter button">Llamanos ahora</div>
              </div>

              {/* cuarto mode */}
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <HiChatBubbleBottomCenter size={25}/>
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Mensaje</span>
                    <span className="secondaryText">+51 923 495 571</span>
                  </div>
                </div>
                <div className="flexCenter button">Escríbenos ahora</div>
              </div>
            </div>
          </div>
        </div>

        {/*lado derecho*/}
        <div className="c-right">
          <div className="image-container">
            <img src="../img/edificio3.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact