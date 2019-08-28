import React from "react";
import SiteLogo from "../entities/blocks/SiteLogo";
import { Link } from 'react-router-dom';
import config from "../../config";

const BASEURL = `${config.baseurl}`;

const Navbar = () => {
  return (
    <div>
      <nav className="light-blue lighten-1" role="navigation">
        <div className="nav-wrapper container">
          <Link id="logo-container" to="/" className="brand-logo">
            <SiteLogo />
          </Link>
          <ul className="right hide-on-med-and-down">
            <li>
              <a href={`${BASEURL}user`} target="_blank" rel="noopener noreferrer">Login</a>
            </li>
          </ul>
          <ul id="nav-mobile" className="sidenav">
            <li>
              <a href={`${BASEURL}user`} target="_blank" rel="noopener noreferrer">Login</a>
            </li>
          </ul>
          <a href="/" data-target="nav-mobile" className="sidenav-trigger">
            <span style={{ fontSize: "30px" }}>☰</span>
          </a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
