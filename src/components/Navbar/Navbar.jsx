import React from "react";
import "./Navbar.css";

import logo from "../../assets/logo.png";
import searchIcon from "../../assets/search_icon.svg";
import bellIcon from "../../assets/bell_icon.svg";
import profileIcon from "../../assets/profile_img.png";
import caretIcon from "../../assets/caret_icon.svg";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="logo" className="logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={searchIcon} alt="search" className="icon icon--search" />
        <p>Children</p>
        <img src={bellIcon} alt="search" className="icon icon--bell" />
        <div className="navbar-profile">
          <img src={profileIcon} alt="profile" className="icon icon--profile" />
          <img src={caretIcon} alt="caret" className="icon icon--caret" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
