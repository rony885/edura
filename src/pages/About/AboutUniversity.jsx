import React from "react";
import { Link } from "react-router-dom";

const AboutUniversity = () => {
  return (
    <div
      class="overflow-hidden overflow-hidden bg-smoke space"
      id="about-sec"
      style={{
        backgroundImage: "url('/assets/img/bg/about-5-bg.png')",
      }}
    >
      <div class="container">
        <div class="row">
          <div class="col-xl-6 mb-50 mb-xl-0">
            <div class="img-box4">
              <div class="img1">
                <img
                  class="tilt-active"
                  src="/assets/img/normal/about_5_1.png"
                  alt="About"
                />
              </div>
              <div class="about-grid">
                <h3 class="about-grid_year">
                  <span class="counter-number">10</span>k+
                </h3>
                <p class="about-grid_text">Students Active Our Courses</p>
              </div>
              <div class="img2">
                <img
                  class="tilt-active"
                  src="/assets/img/normal/about_5_2.png"
                  alt="About"
                />
              </div>
              <div
                class="shape1 shape-mockup jump"
                data-bottom="0"
                data-left="-46px"
              >
                <img src="/assets/img/normal/about_5_1shape.png" alt="About" />
              </div>
            </div>
          </div>
          <div class="col-xl-6">
            <div class="title-area mb-35">
              <span class="sub-title">
                <i class="fal fa-book me-2"></i> About Our Institute
              </span>
              <h2 class="sec-title">Welcome to Aim Coaching Center.</h2>
            </div>
            <p class="mt-n2 mb-25">
              Collaboratively simplify user friendly networks after principle
              centered coordinate effective methods of empowerment distributed
              niche markets pursue market positioning web-readiness after
              resource sucking applications.
            </p>
            <div class="row mb-35 gy-4">
              <div class="col-lg-6">
                <div class="about-grid3">
                  <div class="about-grid-icon">
                    <img
                      src="assets/img/icon/about-grid-icon2-1.svg"
                      alt="icon"
                    />
                  </div>
                  <div class="details">
                    <h5>Undergraduate Education</h5>
                    <p>With flexible courses</p>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="about-grid3">
                  <div class="icon">
                    <img
                      src="assets/img/icon/about-grid-icon2-2.svg"
                      alt="icon"
                    />
                  </div>
                  <div class="details">
                    <h5>Postgraduate Education</h5>
                    <p>Study flexibly online</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="row align-items-center">
              <div class="col-md-auto">
                <div class="about-grid_img mb-30 mb-md-0">
                  <img src="assets/img/normal/about_1_4.png" alt="img" />
                </div>
              </div>
              <div class="col-md-7">
                <div class="checklist">
                  <ul>
                    <li>Get access to 4,000+ of our top courses</li>
                    <li>Popular topics to learn now</li>
                    <li>Find the right instructor for you</li>
                  </ul>
                </div>
              </div>
            </div>
            <Link to="/courses" class="th-btn mt-40">
              View Courses<i class="fa-regular fa-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUniversity;
