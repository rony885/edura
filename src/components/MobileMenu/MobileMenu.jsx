import React from "react";
import { Link } from "react-router-dom";

const MobileMenu = () => {
  return (
    <div className="th-menu-wrapper">
      <div className="th-menu-area text-center">
        <button className="th-menu-toggle">
          <i className="fal fa-times"></i>
        </button>
        <div className="mobile-logo">
          <Link to="/">
            <img src="/assets/img/logo.svg" alt="Edura" />
          </Link>
        </div>
        <div className="th-mobile-menu">
          <ul>
            <li className="menu-item-has-children">
              <Link to="/">Home</Link>
              <ul className="sub-menu">
                <li className="menu-item-has-children">
                  <Link to="#">Multipage</Link>
                  <ul className="sub-menu">
                    <li>
                      <Link to="/">Home University</Link>
                    </li>
                    <li>
                      <Link to="home-2.html">Home Online Education</Link>
                    </li>
                    <li>
                      <Link to="home-3.html">Home University Admission</Link>
                    </li>
                    <li>
                      <Link to="home-4.html">Home Digital Education</Link>
                    </li>
                    <li>
                      <Link to="home-5.html">
                        Home Academy <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-6.html">
                        Home Online Training
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-7.html">
                        Home Online Mentors
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-8.html">
                        Home Online Courses
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-9.html">
                        Home Kindergarten <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-10.html">
                        Home University <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-11.html">
                        Online Education <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-12.html">
                        Online Instructor <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-13.html">
                        Skill Development <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-14.html">
                        Home Trainer <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home-15.html">
                        Home Admission <span className="new-label">New</span>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-item-has-children">
                  <Link to="#">Onepage</Link>
                  <ul className="sub-menu">
                    <li>
                      <Link to="home1-onepage.html">University Onepage</Link>
                    </li>
                    <li>
                      <Link to="home2-onepage.html">
                        Online Education Onepage
                      </Link>
                    </li>
                    <li>
                      <Link to="home3-onepage.html">
                        University Admission Onepage
                      </Link>
                    </li>
                    <li>
                      <Link to="home4-onepage.html">
                        Digital Education Onepage
                      </Link>
                    </li>
                    <li>
                      <Link to="home5-onepage.html">
                        Academy Onepage <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home6-onepage.html">
                        Online Training Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home7-onepage.html">
                        Online Mentors Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home8-onepage.html">
                        Online Courses Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home9-onepage.html">
                        Kindergarten Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home10-onepage.html">
                        University Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home11-onepage.html">
                        Online Education Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home12-onepage.html">
                        Online Instructor Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home13-onepage.html">
                        Skill Development Onepage
                        <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home14-onepage.html">
                        Trainer Onepage <span className="new-label">New</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="home15-onepage.html">
                        Admission Onepage <span className="new-label">New</span>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-item-has-children">
                  <Link to="#">RTL</Link>
                  <ul className="sub-menu">
                    <li>
                      <Link to="home1-rtl.html">University RTL</Link>
                    </li>
                    <li>
                      <Link to="home2-rtl.html">Online Education RTL</Link>
                    </li>
                    <li>
                      <Link to="home3-rtl.html">University Admission RTL</Link>
                    </li>
                    <li>
                      <Link to="home4-rtl.html">Digital Education RTL</Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <Link to="#">Courses</Link>
              <ul className="sub-menu">
                <li>
                  <Link to="course.html">Courses With Sidebar</Link>
                </li>
                <li>
                  <Link to="course-2.html">Courses Without Sidebar</Link>
                </li>
                <li>
                  <Link to="course-3.html">Courses Videos</Link>
                </li>
                <li>
                  <Link to="course-details.html">Course Details</Link>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <Link to="#">Teachers</Link>
              <ul className="sub-menu">
                <li>
                  <Link to="team.html">Instructors</Link>
                </li>
                <li>
                  <Link to="team-details.html">Instructors Details</Link>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <Link to="#">Pages</Link>
              <ul className="sub-menu">
                <li>
                  <Link to="about.html">About Us</Link>
                </li>
                <li className="menu-item-has-children">
                  <Link to="#">Shop</Link>
                  <ul className="sub-menu">
                    <li>
                      <Link to="shop.html">Shop</Link>
                    </li>
                    <li>
                      <Link to="shop-details.html">Shop Details</Link>
                    </li>
                    <li>
                      <Link to="cart.html">Cart Page</Link>
                    </li>
                    <li>
                      <Link to="checkout.html">Checkout</Link>
                    </li>
                    <li>
                      <Link to="wishlist.html">Wishlist</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="event.html">Events</Link>
                </li>
                <li>
                  <Link to="event-details.html">Event Details</Link>
                </li>
                <li>
                  <Link to="gallery.html">Gallery</Link>
                </li>
                <li>
                  <Link to="error.html">Error Page</Link>
                </li>
              </ul>
            </li>
            <li className="menu-item-has-children">
              <Link to="#">Blog</Link>
              <ul className="sub-menu">
                <li>
                  <Link to="blog.html">Blog</Link>
                </li>
                <li>
                  <Link to="blog-details.html">Blog Details</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="contact.html">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
