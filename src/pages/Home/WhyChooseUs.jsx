import React from "react";
import styled from "styled-components";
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
    <Wrapper>
      <section className="why-area-1 space overflow-hidden pb-0">
        <div className="container">
          <div className="row align-items-center main_item">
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
                  {/* <img
                  src="/assets/img/normal/student-group_1_1.png"
                  alt="Students"
                /> */}
                </div>

                <div className="text-end">
                  <Link className="th-btn mt-30" to="/about">
                    About More <i className="far fa-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-xl-6">
              <div className="wcu-wrap1">
                <div className="title-area mb-25">
                  <span className="sub-title">
                    <i className="fal fa-book me-2"></i> About Our Institute
                  </span>
                  <h2 className="sec-title">Welcome to Aim Coaching Center.</h2>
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
    </Wrapper>
  );
};

const Wrapper = styled.section`
  @media (max-width: 1024px) {
    .main_item {
      display: flex;
      flex-direction: column-reverse;
      gap: 30px;
    }
  }
`;

export default WhyChooseUs;
