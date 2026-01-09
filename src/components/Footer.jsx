// import React from "react";

// const Footer = () => {
//   return (
//     <footer
//       className="footer-wrapper footer-layout1"
//       data-bg-src="assets/img/bg/footer-bg.png"
//     >
//       <div
//         className="shape-mockup footer-shape1 jump"
//         data-left="60px"
//         data-top="70px"
//       >
//         <img src="assets/img/normal/footer-bg-shape1.png" alt="img" />
//       </div>
//       <div
//         className="shape-mockup footer-shape2 jump-reverse"
//         data-right="80px"
//         data-bottom="120px"
//       >
//         <img src="assets/img/normal/footer-bg-shape2.png" alt="img" />
//       </div>
//       <div className="footer-top">
//         <div className="container">
//           <div className="footer-contact-wrap">
//             <div className="footer-contact">
//               <div className="footer-contact_icon icon-btn">
//                 <i className="fal fa-phone"></i>
//               </div>
//               <div className="media-body">
//                 <p className="footer-contact_text">Call us any time:</p>
//                 <Link
//                   to="tel%2b11234567890.html"
//                   className="footer-contact_link"
//                 >
//                   +256 214 203 215
//                 </Link>
//               </div>
//             </div>
//             <div className="divider"></div>
//             <div className="footer-contact">
//               <div className="footer-contact_icon icon-btn">
//                 <i className="fal fa-envelope"></i>
//               </div>
//               <div className="media-body">
//                 <p className="footer-contact_text">Email us 24/7 hours:</p>
//                 <Link to="mailto:info@edura.com" className="footer-contact_link">
//                   info@edura.com
//                 </Link>
//               </div>
//             </div>
//             <div className="divider"></div>
//             <div className="footer-contact">
//               <div className="footer-contact_icon icon-btn">
//                 <i className="fal fa-location-dot"></i>
//               </div>
//               <div className="media-body">
//                 <p className="footer-contact_text">Our university location:</p>
//                 <Link
//                   to="https://www.google.com/maps"
//                   className="footer-contact_link"
//                 >
//                   147/I, Green Road, Dhaka
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="footer-wrap" data-bg-src="assets/img/bg/jiji.png">
//         <div className="widget-area">
//           <div className="container">
//             <div className="row justify-content-between">
//               <div className="col-md-6 col-xxl-3 col-xl-3">
//                 <div className="widget footer-widget">
//                   <div className="th-widget-about">
//                     <div className="about-logo">
//                       <Link to="index-2.html">
//                         <img src="assets/img/logo-white.svg" alt="Edura" />
//                       </Link>
//                     </div>
//                     <p className="about-text">
//                       Continually optimize backward manufactured products
//                       whereas communities negotiate life compelling alignments
//                     </p>
//                     <div className="th-social">
//                       <h6 className="title text-white">FOLLOW US ON:</h6>
//                       <Link to="https://www.facebook.com/">
//                         <i className="fab fa-facebook-f"></i>
//                       </Link>
//                       <Link to="https://www.twitter.com/">
//                         <i className="fab fa-twitter"></i>
//                       </Link>
//                       <Link to="https://www.linkedin.com/">
//                         <i className="fab fa-linkedin-in"></i>
//                       </Link>
//                       <Link to="https://www.youtube.com/">
//                         <i className="fab fa-youtube"></i>
//                       </Link>
//                       <Link to="https://www.skype.com/">
//                         <i className="fab fa-skype"></i>
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-6 col-xl-auto">
//                 <div className="widget widget_nav_menu footer-widget">
//                   <h3 className="widget_title">Quick Links</h3>
//                   <div className="menu-all-pages-container">
//                     <ul className="menu">
//                       <li>
//                         <Link to="course.html">Life Coach</Link>
//                       </li>
//                       <li>
//                         <Link to="course.html">Business Coach</Link>
//                       </li>
//                       <li>
//                         <Link to="course.html">Health Coach</Link>
//                       </li>
//                       <li>
//                         <Link to="course.html">Development</Link>
//                       </li>
//                       <li>
//                         <Link to="course.html">Web Design</Link>
//                       </li>
//                       <li>
//                         <Link to="course.html">SEO Optimize</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-6 col-xl-auto">
//                 <div className="widget widget_nav_menu footer-widget">
//                   <h3 className="widget_title">Resources</h3>
//                   <div className="menu-all-pages-container">
//                     <ul className="menu">
//                       <li>
//                         <Link to="contact.html">Community</Link>
//                       </li>
//                       <li>
//                         <Link to="contact.html">Support</Link>
//                       </li>
//                       <li>
//                         <Link to="contact.html">Video Guides</Link>
//                       </li>
//                       <li>
//                         <Link to="contact.html">Documentation</Link>
//                       </li>
//                       <li>
//                         <Link to="contact.html">Security</Link>
//                       </li>
//                       <li>
//                         <Link to="contact.html">Template</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-md-6 col-xxl-3 col-xl-3">
//                 <div className="widget newsletter-widget footer-widget">
//                   <h3 className="widget_title">Get in touch!</h3>
//                   <p className="footer-text">
//                     Subscribe our newsletter to get our latest Update & news
//                   </p>
//                   <form className="newsletter-form form-group">
//                     <input
//                       className="form-control"
//                       type="email"
//                       placeholder="Email Email"
//                       required=""
//                     />
//                     <i className="far fa-envelope"></i>
//                     <button type="submit" className="th-btn style3">
//                       Subscribe Now <i className="far fa-arrow-right ms-1"></i>
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="container">
//           <div className="copyright-wrap">
//             <div className="row justify-content-between align-items-center">
//               <div className="col-md-6">
//                 <p className="copyright-text">
//                   Copyright © 2023 <Link to="index-2.html">Edura</Link> All Rights
//                   Reserved.
//                 </p>
//               </div>
//               <div className="col-md-6 text-end d-none d-md-block">
//                 <div className="footer-links">
//                   <ul>
//                     <li>
//                       <Link to="about.html">Privacy Policy</Link>
//                     </li>
//                     <li>
//                       <Link to="about.html">Terms & Condition</Link>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="footer-wrapper footer-layout1"
      style={{
        backgroundImage: "url(/assets/img/bg/footer-bg.png)",
      }}
    >
      {/* Shapes */}
      <div
        className="shape-mockup footer-shape1 jump"
        style={{ left: "60px", top: "70px" }}
      >
        <img src="/assets/img/normal/footer-bg-shape1.png" alt="img" />
      </div>

      <div
        className="shape-mockup footer-shape2 jump-reverse"
        style={{ right: "80px", bottom: "120px" }}
      >
        <img src="/assets/img/normal/footer-bg-shape2.png" alt="img" />
      </div>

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
                <p className="footer-contact_text">Our university location:</p>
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
                          style={{ width: "60px", height: "44px" }}
                        />
                      </Link>
                    </div>
                    <p className="about-text">
                      Continually optimize backward manufactured products
                      whereas communities negotiate life compelling alignments
                    </p>

                    <div className="th-social">
                      <h6 className="title text-white">FOLLOW US ON:</h6>
                      <Link to="#">
                        <i className="fab fa-facebook-f"></i>
                      </Link>
                      <Link to="#">
                        <i className="fab fa-twitter"></i>
                      </Link>
                      <Link to="#">
                        <i className="fab fa-linkedin-in"></i>
                      </Link>
                      <Link to="#">
                        <i className="fab fa-youtube"></i>
                      </Link>
                      <Link to="#">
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
                      <Link to="#">Life Coach</Link>
                    </li>
                    <li>
                      <Link to="#">Business Coach</Link>
                    </li>
                    <li>
                      <Link to="#">Health Coach</Link>
                    </li>
                    <li>
                      <Link to="#">Development</Link>
                    </li>
                    <li>
                      <Link to="#">Web Design</Link>
                    </li>
                    <li>
                      <Link to="#">SEO Optimize</Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Resources */}
              <div className="col-md-6 col-xl-auto">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">Resources</h3>
                  <ul className="menu">
                    <li>
                      <Link to="#">Community</Link>
                    </li>
                    <li>
                      <Link to="#">Support</Link>
                    </li>
                    <li>
                      <Link to="#">Video Guides</Link>
                    </li>
                    <li>
                      <Link to="#">Documentation</Link>
                    </li>
                    <li>
                      <Link to="#">Security</Link>
                    </li>
                    <li>
                      <Link to="#">Template</Link>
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
                    <button type="submit" className="th-btn style3">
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
              <div className="col-md-6">
                <p className="copyright-text">
                  © 2023 <Link to="/">Edura</Link>. All Rights Reserved.
                </p>
              </div>
              <div className="col-md-6 text-end d-none d-md-block">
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
  );
};

export default Footer;
