import React from "react";
import { Link } from "react-router-dom";

const counters = [
  { number: "3.9", suffix: "k", title: "Successfully Trained" },
  { number: "15.8", suffix: "k", title: "Classes Completed" },
  { number: "97.5", suffix: "k", title: "Satisfaction Rate" },
  { number: "100.2", suffix: "k", title: "Students Community" },
];

const Offer = () => {
  return (
    <>
      {/* Counter Section */}
      <div className="container">
        <div
          className="counter-area-1 bg-theme"
          style={{ backgroundImage: "url('/assets/img/bg/counter-bg_1.png')" }}
        >
          <div className="row justify-content-between">
            {counters.map((counter, idx) => (
              <div key={idx} className="col-sm-6 col-xl-3 counter-card-wrap">
                <div className="counter-card">
                  <h2 className="counter-card_number">
                    <span className="counter-number">{counter.number}</span>
                    {counter.suffix}
                    <span className="fw-normal">+</span>
                  </h2>
                  <p className="counter-card_text">
                    <strong>{counter.title.split(" ")[0]}</strong>{" "}
                    {counter.title.split(" ").slice(1).join(" ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <section className="cta-area-2 position-relative space-bottom">
        <div
          className="cta-bg-img"
          style={{ backgroundImage: "url('/assets/img/bg/cta-bg2.png')" }}
        ></div>
        <div
          className="cta-bg-img2"
          style={{ backgroundImage: "url('/assets/img/bg/cta-bg2-shape.png')" }}
        ></div>

        {/* Shapes */}
        <div className="shape-mockup cta-shape1 jump d-md-block d-none">
          <img src="/assets/img/normal/cta_2_shape1.png" alt="shape" />
        </div>
        <div className="shape-mockup cta-shape2 jump-reverse d-md-block d-none">
          <img src="/assets/img/normal/cta_2_shape2.png" alt="shape" />
        </div>
        <div className="shape-mockup cta-shape3 spin d-md-block d-none">
          <img src="/assets/img/normal/cta_2_shape3.png" alt="shape" />
        </div>

        <div className="container text-center">
          <div className="cta-wrap2">
            <div className="title-area text-center mb-35">
              <span className="sub-title">
                <i className="fal fa-book me-2"></i>Are You Ready For This Offer
              </span>
              <h2 className="sec-title text-white">
                40% Offer First{" "}
                <span className="text-theme2">100 Student’s</span> For Featured
                <br />
                <span className="fw-normal">Topics by Education Category</span>
              </h2>
              <p className="cta-text">
                Get unlimited access to 6,000+ of Udemy’s top courses for your
                team. Learn and improve skills across business, tech, design,
                and more.
              </p>
            </div>
            <div className="btn-group justify-content-center">
              <Link to="/about" className="th-btn style3">
                Join With Us<i className="fas fa-arrow-right ms-2"></i>
              </Link>
              <Link to="/contact" className="th-btn style2">
                Become A Teacher<i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Offer;
