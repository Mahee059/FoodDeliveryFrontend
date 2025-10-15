import React from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { FaSearch } from "react-icons/fa"; 
import { BsBasketFill } from "react-icons/bs";

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={assets.logo} alt="logo" className="logo" />

      <ul>
        <li>home</li>
        <li>menu</li>
        <li>mobile-app</li>
        <li>contact us</li>
      </ul>

      <div className="navbar-right">
        <FaSearch className="icon" />

        <div className="navbar-search-icon">
          <BsBasketFill className="icon" />
          <div className="dot"></div>
        </div>

        {/* ✅ Button should be inside navbar-right */}
        <button className="sign-in-btn">sign in</button>
      </div>
    </div>
  );
};

export default Navbar;
