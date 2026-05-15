import React from "react";
import "./Services.css";

function Services() {

  const services = [
    {
      title:"Digital Education",
      desc:"Smart classes and digital learning for students."
    },
    {
      title:"Farmer Support",
      desc:"Modern farming technology and irrigation support."
    },
    {
      title:"Road Development",
      desc:"Clean and connected village roads."
    },
    {
      title:"Digital Panchayat",
      desc:"Online village services and transparency."
    }
  ];

  return (
    <section className="services">

      <h2>
        Village Development Services
      </h2>

      <div className="service-container">

        {
          services.map((item,index)=>(
            <div className="service-card" key={index}>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>
          ))
        }

      </div>

    </section>
  );
}

export default Services;