import React from "react";
import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        सूर्यपुरा
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/services">Services</Link>
        </li>

        <li>
          <Link to="/stats">Stats</Link>
        </li>

        <li>
          <Link to="/socialposts">Social Posts</Link>
        </li>

        <li>
          <Link to="/leader">Leader</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;