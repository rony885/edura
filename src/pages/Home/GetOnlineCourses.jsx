import React from "react";
import { Link } from "react-router-dom";

const GetOnlineCourses = () => {
  return (
    <section
      className="cta-area-1"
      style={{ backgroundImage: "url('/assets/img/bg/cta-bg1.png')" }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-lg-8">
            <div className="cta-wrap title-area mb-0">
              <div className="cta-icon">
                <img src="/assets/img/normal/cta-icon1.png" alt="icon" />
              </div>
              <div className="cta-content">
                <h2 className="cta-title sec-title">Get Online Courses</h2>
                <p className="cta-text">
                  Met consectetur adipiscing sed eiustempore dolore
                </p>
              </div>
              <Link to="/about" className="th-btn style8">
                Join With Us <i className="fas fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-img-1" data-overlay="title" data-opacity="8">
        <img src="/assets/img/normal/cta_1_1.png" alt="Imagee" />
        <Link
          to="https://www.youtube.com/watch?v=_sI_Ps7JSEk"
          className="play-btn style2 popup-video"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-sharp fa-solid fa-play"></i>
        </Link>
      </div>
    </section>
  );
};

export default GetOnlineCourses;
