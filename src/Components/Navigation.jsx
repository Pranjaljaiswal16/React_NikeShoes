import logo from "../assets/brand_logo.png";

import React from "react";
import "./Navigation.css";
const Navigation = () => {
  return (
    <div>
      <nav>
        <div>
          <img src={logo} />
        </div>

        <ul>
          <li>Menu</li>
          <li>Location</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button>Login</button>
      </nav>
    </div>
  );
};

export default Navigation;
