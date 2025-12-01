
import React from "react";
import "./Navbar.css";
export const Navbar = () => {
  return (
    <nav className="navbar ">
      <div className="logo">
        <img src="/logo1.png" alt="Logo" />
      </div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </nav>
  );
};
