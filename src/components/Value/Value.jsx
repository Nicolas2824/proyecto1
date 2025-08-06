import React, { useState } from 'react'
import {Accordion, 
  AccordionItem, 
  AccordionItemHeading, 
  AccordionItemButton, 
  AccordionItemPanel,
   AccordionItemState
  } from 'react-accessible-accordion'
  import "react-accessible-accordion/dist/fancy-example.css";
  import { MdOutlineArrowDropDown } from 'react-icons/md';
  import './Value.css';
  import data from '../../utils/accordion';
const Value = () => {
  const [className, setClassName] = useState(null)
  return (
    <section className="v-wrapper">
      <div className="paddings innerWidth flexCenter v-container">
        {/*lado izquierdo*/}
        <div className="v-left">
          <div className="image-container">
            <img src="../img/edificio2.png" alt="" />
          </div>
        </div>

        {/*lado derecho*/}
        <div className="flexColStart v-right">
          <span className="orangeText">Nuestras Reseñas</span>
          <span className="primaryText">Recomendaciones que añadimos</span>
          <span className="secondaryText">
            Siempre estamos listos para ofrecerte un buen servicio
            <br />
          Te recomendamos un buen lugar para que tengas tu primera propiedad
          </span>
          
          <Accordion
          className="accordion"
          allowMultipleExpanded={false}
          preExpanded={[0]}
          >
            {data.map((item, i) => {
                  
                  return(
                    <AccordionItem className={`accordionItem ${className}`} key={i} uuid={i}>
                    <AccordionItemHeading>
                    <AccordionItemButton className="flexCenter accordionButton">
                     <AccordionItemState>
                         {({expanded}) => 
                          expanded 
                          ? setClassName("expanded") 
                          : setClassName("collapsed")
                          }
                     </AccordionItemState>

                      <div className="flexCenter icon">{item.icon}</div>
                      <span className="primaryText">
                        {item.heading}
                      </span>
                      <div className="flexCenter icon">
                        <MdOutlineArrowDropDown size={20}/>
                      </div>
                    </AccordionItemButton>
                    </AccordionItemHeading>

                    <AccordionItemPanel>
                      <p className="secondaryText">
                        {item.detail}
                      </p>
                    </AccordionItemPanel>
                    </AccordionItem>
                  );
                })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Value;