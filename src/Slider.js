import React, { useEffect, useState } from "react";
import "./Slider.css";

export default function Slider() {

  const images = [
    "/Pic1.jpeg",
    "/Pic2.jpeg",
    "/Pic3.jpeg",
    "/Pic4.jpeg"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 4500);  // ⏳ Smooth 3.5s cycle

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider-container">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          className={`slide ${index === i ? "active" : ""}`}
          alt="background slideshow"
        />
      ))}
    </div>
  );
}
