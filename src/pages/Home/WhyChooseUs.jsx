import React from "react";
import { Link } from "react-router-dom";

const boxesData = [
  {
    id: 1,
    title: "World Class Trainers",
    text: "Seamlessly envisioneer tactical data through services.",
    iconClass: "fas fa-check-circle",
  },
  {
    id: 2,
    title: "Easy Learning",
    text: "Seamlessly envisioneer tactical data through services.",
    iconClass: "fas fa-check-circle",
  },
  {
    id: 3,
    title: "Flexible",
    text: "Seamlessly envisioneer tactical data through services.",
    iconClass: "fas fa-check-circle",
  },
  {
    id: 4,
    title: "Affordable Price",
    text: "Seamlessly envisioneer tactical data through services.",
    iconClass: "fas fa-check-circle",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-area-1 space overflow-hidden">
      {/* Shapes */}
      <div
        className="shape-mockup why-shape-1 jump"
        data-top="10%"
        data-left="7%"
      >
        <img src="/assets/img/normal/about_1_shape1.png" alt="Shape" />
      </div>
      <div
        className="shape-mockup why-shape-2"
        style={{ backgroundImage: "url('/assets/img/bg/course_bg_1.png')" }}
      ></div>
      <div
        className="shape-mockup why-shape-3 jump-reverse"
        data-bottom="25%"
        data-right="-3%"
      >
        <img src="/assets/img/normal/wcu_1_shape2.png" alt="Shape" />
      </div>

      <div className="container">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col-xl-6">
            <div className="wcu-img-1">
              <div className="img1">
                <img src="/assets/img/normal/wcu_1_1.png" alt="Students" />
              </div>

              <div className="student-count jump-reverse">
                <h5 className="title">
                  <span className="text-theme">
                    <span className="counter-number">10</span>k+
                  </span>{" "}
                  Active Students
                </h5>
                <img
                  src="/assets/img/normal/student-group_1_1.png"
                  alt="Students"
                />
              </div>

              <div className="text-end">
                <Link className="th-btn mt-30" to="/contact">
                  Get Started <i className="far fa-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-xl-6">
            <div className="wcu-wrap1">
              <div className="title-area mb-25">
                <span className="sub-title">
                  <i className="fal fa-book me-2"></i> WHY CHOOSE US
                </span>
                <h2 className="sec-title">
                  Thousands Of Experts Around The World Ready To Help.
                </h2>
                <p className="sec-text mt-20">
                  Synergistically visualize alternative content before
                  cross-functional core. Rapidiously administra standardized
                  value via focused benefits. Rapidiously redefine highly
                  efficient niche markets with plug-and-play materials
                  professionally seize client-centric solutions.
                </p>
              </div>

              {/* Boxes */}
              <div className="row gy-4">
                {boxesData.map((item) => (
                  <div className="col-md-6" key={item.id}>
                    <div className="wcu-box">
                      <div className="wcu-box_icon">
                        <i className={item.iconClass}></i>
                      </div>
                      <div className="wcu-box_details">
                        <h3 className="box-title">{item.title}</h3>
                        <p className="wcu-box_text">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
