import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <Wrapper>
      <footer
        className="footer-wrapper footer-layout1"
        style={{
          backgroundImage: "url(/assets/img/bg/footer-bg.png)",
        }}
      >
        {/* Shapes */}
        {/* <div
        className="shape-mockup footer-shape1 jump"
        style={{ left: "60px", top: "70px" }}
      >
        <img src="/assets/img/normal/footer-bg-shape1.png" alt="img" />
      </div> */}

        {/* <div
        className="shape-mockup footer-shape2 jump-reverse"
        style={{ right: "80px", bottom: "120px" }}
      >
        <img src="/assets/img/normal/footer-bg-shape2.png" alt="img" />
      </div> */}

        {/* Top Contact */}
        <div className="footer-top">
          <div className="container">
            <div className="footer-contact-wrap">
              <div className="footer-contact">
                <div className="footer-contact_icon icon-btn">
                  <i className="fal fa-phone"></i>
                </div>
                <div className="media-body">
                  <p className="footer-contact_text">Call us any time:</p>
                  <Link to="tel:01316934733" className="footer-contact_link">
                    ০১৩১৬৯৩৪৭৩৩
                  </Link>
                </div>
              </div>

              <div className="divider"></div>

              <div className="footer-contact">
                <div className="footer-contact_icon icon-btn">
                  <i className="fal fa-envelope"></i>
                </div>
                <div className="media-body">
                  <p className="footer-contact_text">Email us 24/7 hours:</p>
                  <Link
                    to="mailto:info@aimcoachingcentre.com"
                    className="footer-contact_link"
                  >
                    info@aimcoachingcentre.com
                  </Link>
                </div>
              </div>

              <div className="divider"></div>

              <div className="footer-contact">
                <div className="footer-contact_icon icon-btn">
                  <i className="fal fa-location-dot"></i>
                </div>
                <div className="media-body">
                  <p className="footer-contact_text">Our location:</p>
                  <Link
                    to="https://www.google.com/maps"
                    className="footer-contact_link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    বকুলতলা মোড়, খরমপট্টি, কিশোরগঞ্জ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div
          className="footer-wrap"
          style={{
            backgroundImage: "url(/assets/img/bg/jiji.png)",
          }}
        >
          <div className="widget-area">
            <div className="container">
              <div className="row justify-content-between">
                {/* About */}
                <div className="col-md-6 col-xxl-3 col-xl-3">
                  <div className="widget footer-widget">
                    <div className="th-widget-about">
                      <div className="about-logo">
                        <Link to="/">
                          {/* <img src="/assets/img/logo-white.svg" alt="Edura" />  */}
                          <img
                            src="/assets/img/Amin cc logo.jpeg"
                            alt="Edura"
                            style={{ width: "75px", height: "75px" }}
                          />
                        </Link>
                      </div>
                      <p className="about-text">
                        Continually optimize backward manufactured products
                        whereas communities negotiate life compelling alignments
                      </p>

                      <div className="th-social">
                        <h6 className="title text-white">FOLLOW US ON:</h6>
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
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="col-md-6 col-xl-auto">
                  <div className="widget widget_nav_menu footer-widget">
                    <h3 className="widget_title">Quick Links</h3>
                    <ul className="menu">
                      <li>
                        <Link to="/about">About Us</Link>
                      </li>
                      <li>
                        <Link to="/courses">Courses</Link>
                      </li>
                      <li>
                        <Link to="/instructors">Instructors</Link>
                      </li>
                      <li>
                        <Link to="/gallery">Gallery</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Categories */}
                <div className="col-md-6 col-xl-auto">
                  <div className="widget widget_nav_menu footer-widget">
                    <h3 className="widget_title">Categories</h3>
                    <ul className="menu">
                      <li>
                        <Link to="#">Class Six</Link>
                      </li>
                      <li>
                        <Link to="#">Class Seven</Link>
                      </li>
                      <li>
                        <Link to="#">Class Eight</Link>
                      </li>
                      <li>
                        <Link to="#">Class Nine</Link>
                      </li>
                      <li>
                        <Link to="#">Class Ten</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Newsletter */}
                <div className="col-md-6 col-xxl-3 col-xl-3">
                  <div className="widget newsletter-widget footer-widget">
                    <h3 className="widget_title">Get in touch!</h3>
                    <p className="footer-text">
                      Subscribe our newsletter to get our latest Update & news
                    </p>

                    <form className="newsletter-form form-group">
                      <input
                        className="form-control"
                        type="email"
                        placeholder="Email Address"
                        required
                      />
                      <i className="far fa-envelope"></i>
                      <button type="submit" className="th-btn style3" disabled>
                        Subscribe Now
                        <i className="far fa-arrow-right ms-1"></i>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="container">
            <div className="copyright-wrap">
              <div className="row align-items-center">
                <div className="col-sm-12 col-md-6">
                  <p className="copyright-text">
                    © 2026 <Link to="/">Aim Coaching Center</Link>. All Rights
                    Reserved.
                  </p>
                </div>
                <div className="col-sm-12 col-md-6 text-end d-md-block privacy_terms">
                  <ul className="footer-links">
                    <li>
                      <Link to="#">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link to="#">Terms & Condition</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </Wrapper>
  );
};

// const Wrapper = styled.section`
//   @media (max-width: 320px) {
//     .privacy_terms,
//     .footer-links li a {
//       text-align: center;
//       display: flex;
//       justify-content: center
//     }
//   }
// `;

const Wrapper = styled.section`
  @media (max-width: 576px) { /* small screens */
    .privacy_terms {
      text-align: center !important;
    }

    .privacy_terms .footer-links {
      display: flex;
      justify-content: center;
      gap: 8px; 
      padding: 0;
      margin: 0;
      list-style: none;
    }

    .privacy_terms .footer-links li {
      margin: 0;
    }
  }
`;


export default Footer;
