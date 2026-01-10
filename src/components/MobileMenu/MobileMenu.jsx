import React from "react";
import styled from "styled-components";
import { Link, NavLink } from "react-router-dom";

const MobileMenu = ({ closeMenu, menuOpen }) => {
  return (
    <Wrapper>
      <div className={`th-menu-wrapper ${menuOpen ? "th-body-visible" : ""}`}>
        <div className="th-menu-area text-center">
          <button className="th-menu-toggle" onClick={closeMenu}>
            <i className="fal fa-times"></i>
          </button>

          <div className="mobile-logo">
            <Link to="/" onClick={closeMenu}>
              {/* <img src="/assets/img/logo.svg" alt="Edura" /> */}
              <img
                src="/assets/img/Amin cc logo.jpeg"
                alt="Amin CC"
                style={{ width: "100px", height: "100px" }}
                // style={{ width: "182px", height: "44px" }}
              />
            </Link>
          </div>

          <div className="th-mobile-menu">
            <ul>
              <li>
                <NavLink to="/" end onClick={closeMenu}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" onClick={closeMenu}>
                  About
                </NavLink>
              </li>

              <li>
                <NavLink to="/courses" onClick={closeMenu}>
                  Courses
                </NavLink>
              </li>

              <li>
                <NavLink to="/instructors" onClick={closeMenu}>
                  Instructors
                </NavLink>
              </li>

              <li>
                <NavLink to="/gallery" onClick={closeMenu}>
                  Gallery
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .th-mobile-menu ul li a {
    color: #000;
    transition: 0.3s;
  }

  .th-mobile-menu ul li a.active {
    color: #0d5ef4;
    font-weight: 600;
  }
`;

export default MobileMenu;
