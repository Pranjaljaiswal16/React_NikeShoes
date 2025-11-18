import React from "react";
import shoes from "../assets/shoe_image.png";
import amazon from "../assets/amazon.png";
import flipkart from "../assets/flipkart.png";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST </h1>

        <p>
          Nike shoes are renowned for their innovative design, performance
          technology, and stylish appeal. Whether you’re hitting the gym,
          running on the track, 
        </p>

        <div className="hero-btn">
          <button className="">Shop Now</button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icons">
            <img src={amazon} alt="amazon-logo" />
            <img src={flipkart} alt="amazon-logo" />
          </div>
        </div>
      </div>
      <div className="hero-image">
        <img src={shoes} />
      </div>
    </div>
  );
};

export default Hero;
