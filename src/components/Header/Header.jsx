import React from "react";
import styled from "styled-components";
import { Link, NavLink } from "react-router-dom";

const Header = ({ toggleMenu }) => {
  return (
    <Wrapper>
      <header className="th-header header-layout1">
        <div className="header-top">
          <div className="container">
            <div className="row justify-content-center justify-content-lg-between align-items-center gy-2">
              <div className="col-auto d-none d-lg-block">
                <div className="header-links">
                  <ul>
                    <li>
                      <i className="far fa-phone"></i>
                      <Link to="tel:+11156456825">+111 (564) 568 25</Link>
                    </li>
                    <li className="d-none d-xl-inline-block">
                      <i className="far fa-envelope"></i>
                      <Link to="mailto:info@Edura.com">info@edura.com</Link>
                    </li>
                    <li>
                      <i className="far fa-clock"></i>Mon - Sat: 8:00 - 15:00
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-auto">
                <div className="header-links header-right">
                  <ul>
                    <li>
                      <div className="header-social">
                        <span className="social-title">Follow Us:</span>
                        <Link to="https://www.facebook.com/">
                          <i className="fab fa-facebook-f"></i>
                        </Link>
                        <Link to="https://www.twitter.com/">
                          <i className="fab fa-twitter"></i>
                        </Link>
                        <Link to="https://www.linkedin.com/">
                          <i className="fab fa-linkedin-in"></i>
                        </Link>
                        <Link to="https://www.youtube.com/">
                          <i className="fab fa-youtube"></i>
                        </Link>
                        <Link to="https://www.instagram.com/">
                          <i className="fab fa-skype"></i>
                        </Link>
                      </div>
                    </li>
                    <li className="d-none d-lg-inline-block">
                      <i className="far fa-user"></i>
                      <Link to="/contact">Login / Register</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sticky-wrapper">
          <div className="menu-area">
            <div className="container">
              <div className="row align-items-center justify-content-between">
                <div className="col-auto">
                  <div className="header-logo">
                    <Link to="/">
                      <img src="/assets/img/logo.svg" alt="Edura" />
                    </Link>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="row">
                    <div className="col-auto">
                      {/* <nav className="main-menu d-none d-lg-inline-block">
                        <ul>
                          <li className={isActive("/") ? "active" : ""}>
                            <Link to="/">Home</Link>
                          </li>

                          <li className={isActive("/about") ? "active" : ""}>
                            <Link to="/about">About</Link>
                          </li>

                          <li className={isActive("/courses") ? "active" : ""}>
                            <Link to="/courses">Courses</Link>
                          </li>

                          <li className={isActive("/teachers") ? "active" : ""}>
                            <Link to="/teachers">Teachers</Link>
                          </li>

                          <li className={isActive("/pages") ? "active" : ""}>
                            <Link to="/pages">Pages</Link>
                          </li>

                          <li className={isActive("/contact") ? "active" : ""}>
                            <Link to="/contact">Contact</Link>
                          </li>
                        </ul>
                      </nav> */}
                      <nav className="main-menu d-none d-lg-inline-block">
                        <ul>
                          <li>
                            <NavLink to="/" end>
                              Home
                            </NavLink>
                          </li>

                          <li>
                            <NavLink to="/about">About</NavLink>
                          </li>

                          <li>
                            <NavLink to="/courses">Courses</NavLink>
                          </li>

                          <li>
                            <NavLink to="/teachers">Teachers</NavLink>
                          </li>

                          <li>
                            <NavLink to="/pages">Pages</NavLink>
                          </li>

                          <li>
                            <NavLink to="/contact">Contact</NavLink>
                          </li>
                        </ul>
                      </nav>

                      {/* ====== fa-bars button ====== */}
                      <button
                        type="button"
                        className="th-menu-toggle d-block d-lg-none"
                        onClick={toggleMenu}
                      >
                        <i className="far fa-bars"></i>
                      </button>
                    </div>
                    <div className="col-auto d-none d-xl-block">
                      <div className="header-button">
                        <button
                          type="button"
                          className="icon-btn searchBoxToggler"
                        >
                          <i className="far fa-search"></i>
                        </button>
                        <Link to="/wishlist" className="icon-btn">
                          <i className="far fa-heart"></i>
                          <span className="badge">3</span>{" "}
                        </Link>
                        <button
                          type="button"
                          className="icon-btn sideMenuToggler"
                        >
                          <i className="far fa-shopping-cart"></i>
                          <span className="badge">5</span>
                        </button>
                        <Link to="/contact" className="th-btn ml-25">
                          Contact Us <i className="fas fa-arrow-right ms-1"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .main-menu ul li a {
    color: #000;
    transition: 0.3s;
  }

  .main-menu ul li a.active {
    color: #0d5ef4 !important;
    font-weight: 600;
  }
`;

export default Header;

// import React from "react";
// import styled from "styled-components";
// import { NavLink } from "react-router-dom";

// const Header = ({ toggleMenu }) => {
//   return (
//     <Wrapper>
//       <header className="th-header header-layout1">
//         <div className="sticky-wrapper">
//           <div className="menu-area">
//             <div className="container">
//               <div className="row align-items-center justify-content-between">
//                 <div className="col-auto">
//                   <div className="header-logo">
//                     <NavLink to="/">
//                       <img src="/assets/img/logo.svg" alt="Edura" />
//                     </NavLink>
//                   </div>
//                 </div>

//                 <div className="col-auto">
//                   <nav className="main-menu d-none d-lg-inline-block">
//                     <ul>
//                       <li>
//                         <NavLink to="/" end>
//                           Home
//                         </NavLink>
//                       </li>

//                       <li>
//                         <NavLink to="/about">About</NavLink>
//                       </li>

//                       <li>
//                         <NavLink to="/courses">Courses</NavLink>
//                       </li>

//                       <li>
//                         <NavLink to="/teachers">Teachers</NavLink>
//                       </li>

//                       <li>
//                         <NavLink to="/pages">Pages</NavLink>
//                       </li>

//                       <li>
//                         <NavLink to="/contact">Contact</NavLink>
//                       </li>
//                     </ul>
//                   </nav>

//                   <button
//                     className="th-menu-toggle d-block d-lg-none"
//                     onClick={toggleMenu}
//                   >
//                     <i className="far fa-bars"></i>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>
//     </Wrapper>
//   );
// };

// const Wrapper = styled.section`
//   .main-menu ul li a {
//     color: #000;
//     transition: 0.3s;
//   }

//   .main-menu ul li a.active {
//     color: #0d5ef4 !important;
//     font-weight: 600;
//   }
// `;

// export default Header;
