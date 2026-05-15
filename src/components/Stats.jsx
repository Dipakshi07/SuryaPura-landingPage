import React from "react";
import "./stats.css";

function Stats() {
  return (
    <section className="stats">

      <div className="stat-box">
        <h1>15K+</h1>
        <p>Village Citizens</p>
      </div>

      <div className="stat-box">
        <h1>95%</h1>
        <p>Education Rate</p>
      </div>

      <div className="stat-box">
        <h1>500+</h1>
        <p>Connected Farmers</p>
      </div>

      <div className="stat-box">
        <h1>100%</h1>
        <p>Digital Services</p>
      </div>

    </section>
  );
}

export default Stats;