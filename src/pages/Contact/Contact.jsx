import React from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/bg/breadcumb-bg.jpg')",
        }}
        data-overlay="title"
        data-opacity="8"
      >
        <div
          className="breadcumb-shape"
          style={{
            backgroundImage: "url('/assets/img/bg/breadcumb_shape_1_1.png')",
          }}
        />

        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">Contact Us</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="space" id="contact-sec">
        <div className="container">
          <div className="map-sec">
            <div className="map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.7310056272386!2d89.2286059153658!3d24.00527418490799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fe9b97badc6151%3A0x30b048c9fb2129bc!2sthemeholy!5e0!3m2!1sen!2sbd!4v1651028958211!5m2!1sen!2sbd"
                loading="lazy"
                allowFullScreen
                title="Google Map"
              />
            </div>
          </div>

          <div className="row">
            {/* Left Info */}
            <div className="col-xl-5 mb-30 mb-xl-0">
              <div className="me-xxl-5 mt-60">
                <div className="title-area mb-25">
                  <h2 className="border-title h3">Have Any Questions?</h2>
                </div>

                <p className="mt-n2 mb-25">
                  Have Link inquiry or some feedback for us? Fill out the form
                  <br />
                  below to contact our team.
                </p>

                <div className="contact-feature">
                  <div className="contact-feature-icon">
                    <i className="fal fa-location-dot"></i>
                  </div>
                  <div className="media-body">
                    <p className="contact-feature_label">Our Address</p>
                    <Link
                      to="https://www.google.com/maps"
                      className="contact-feature_link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {/* 2690 Hiltona Street Victoria Road, */}
                      বকুলতলা মোড়, খরমপট্টি,
                      <br />
                      {/* New York, Canada */}
                      কিশোরগঞ্জ
                    </Link>
                  </div>
                </div>

                <div className="contact-feature">
                  <div className="contact-feature-icon">
                    <i className="fal fa-phone"></i>
                  </div>
                  <div className="media-body">
                    <p className="contact-feature_label">Phone Number</p>
                    <Link to="tel:01316934733" className="contact-feature_link">
                      Mobile: <span>০১৩১৬৯৩৪৭৩৩</span>
                    </Link>
                    <Link
                      to="tel:+01316934733"
                      className="contact-feature_link"
                    >
                      Phone: <span>০১৩১৬৯৩৪৭৩৩</span>
                    </Link>
                  </div>
                </div>

                <div className="contact-feature">
                  <div className="contact-feature-icon">
                    <i className="fal fa-clock"></i>
                  </div>
                  <div className="media-body">
                    <p className="contact-feature_label">Hours of Operation</p>
                    <span className="contact-feature_link">
                      Saturday - Thursday: 10:00 - 22:00
                    </span>
                    <span className="contact-feature_link">
                      Friday: 16:00 - 20:00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="col-xl-7">
              <div
                className="contact-form-wrap"
                data-bg-src="/assets/img/bg/contact_bg_1.png"
              >
                <span className="sub-title">Contact With Us!</span>
                <h2 className="border-title">Get in Touch</h2>

                <p className="mt-n1 mb-30 sec-text">
                  Lorem ipsum dolor sit amet adipiscing elit, sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <form className="contact-form">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control style-white"
                          placeholder="Your Name*"
                        />
                        <i className="fal fa-user"></i>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <input
                          type="email"
                          className="form-control style-white"
                          placeholder="Email Address*"
                        />
                        <i className="fal fa-envelope"></i>
                      </div>
                    </div>

                    <div className="col-md-6">
                      {/* <div className="form-group">
                        <select
                          className="form-select style-white"
                          defaultValue=""
                        >
                          <option value="" disabled hidden>
                            Select Subject*
                          </option>
                          <option>Web Design</option>
                          <option>Web Development</option>
                          <option>Engine Diagnostics</option>
                          <option>Digital Marketing</option>
                        </select>
                      </div> */}
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control style-white"
                          placeholder="Subject*"
                        />
                        <i className="fal fa-pen"></i>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <input
                          type="tel"
                          className="form-control style-white"
                          placeholder="Phone Number*"
                        />
                        <i className="fal fa-phone"></i>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-group">
                        <textarea
                          rows="3"
                          className="form-control style-white"
                          placeholder="Write Your Message*"
                        />
                        <i className="fal fa-pen"></i>
                      </div>
                    </div>

                    <div className="form-btn col-12 mt-10">
                      <button type="submit" className="th-btn">
                        Send Message
                        <i className="fas fa-long-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
