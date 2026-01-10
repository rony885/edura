import React from "react";

const Team = () => {
  return (
    <div className="team-area overflow-hidden space" id="team-sec">
      {/* Background Shapes */}
      <div
        className="shape-mockup team-bg-shape1 jump-reverse d-xxl-block d-none"
        data-left="-2%"
        data-top="0"
      >
        <img src="assets/img/team/team-shape_1_1.png" alt="img" />
      </div>
      <div
        className="shape-mockup team-bg-shape2 jump d-xxl-block d-none"
        data-left="40%"
        data-top="20%"
      >
        <img src="assets/img/team/team-shape_1_2.png" alt="img" />
      </div>
      <div
        className="shape-mockup team-bg-shape3 jump"
        data-left="5%"
        data-bottom="9%"
      >
        <img src="assets/img/team/team-shape_1_3.png" alt="img" />
      </div>
      <div
        className="shape-mockup team-bg-shape4 spin"
        data-left="40%"
        data-bottom="20%"
      >
        <img src="assets/img/team/team-shape_1_4.png" alt="img" />
      </div>
      <div
        className="shape-mockup team-bg-shape5 jump d-lg-block d-none"
        data-right="-7%"
        data-top="10%"
      >
        <img src="assets/img/team/team-shape_1_5.png" alt="img" />
      </div>

      <div className="container">
        <div className="row align-items-center">
          {/* Left Text Section */}
          <div className="col-xl-6 mb-40 mb-xl-0">
            <div className="title-area mb-30">
              <span className="sub-title">
                <i className="fal fa-book me-2"></i> Our Instructor
              </span>
              <h2 className="sec-title">Meet Our Expert Instructor</h2>
              <p className="sec-text mt-20">
                Graduates of XYZ University have achieved remarkable success in
                their chosen fields, with many going on to pursue advanced
                degrees, secure fulfilling careers, and make valuable
                contributions to their communities.
              </p>
              <p className="sec-text">
                The university takes pride in its alumni network, which serves
                as a testament to the quality of education and the opportunities
                provided by the institution.
              </p>
            </div>
            <div className="btn-group mt-30">
              <a href="course.html" className="th-btn">
                Explore Courses<i className="fas fa-arrow-right ms-2"></i>
              </a>
              <a href="contact.html" className="th-btn style7">
                Contact Us<i className="fas fa-arrow-right ms-2"></i>
              </a>
            </div>
          </div>

          {/* Right Team Cards */}
          <div className="col-xl-3 col-md-6">
            {/* Team Card 1 */}
            <div className="team-card team-card-1-1 team-card-1-1-active mt-0">
              <div className="team-img-wrap">
                <div className="team-img">
                  <img src="assets/img/team/team_1_1.jpg" alt="Team" />
                </div>
              </div>
              <div className="team-hover-wrap">
                <div className="team-social">
                  <a href="##" className="icon-btn">
                    <i className="far fa-plus"></i>
                  </a>
                  <div className="th-social">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://vimeo.com/"
                    >
                      <i className="fab fa-vimeo-v"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://linkedin.com/"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://twitter.com/"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://facebook.com/"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </div>
                </div>
                <div className="team-content">
                  <h3 className="team-title">
                    <a href="team-details.html">Hirmar Ubunti</a>
                  </h3>
                  <span className="team-desig">Instructor</span>
                </div>
                <div className="team-info">
                  <span>
                    <i className="fal fa-file-check"></i>2 Courses
                  </span>
                  <span>
                    <i className="fa-light fa-users"></i>Students 60+
                  </span>
                </div>
              </div>
            </div>

            {/* Team Card 2 */}
            <div className="team-card team-card-1-1">
              <div className="team-img-wrap">
                <div className="team-img">
                  <img src="assets/img/team/team_1_2.jpg" alt="Team" />
                </div>
              </div>
              <div className="team-hover-wrap">
                <div className="team-social">
                  <a href="##" className="icon-btn">
                    <i className="far fa-plus"></i>
                  </a>
                  <div className="th-social">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://vimeo.com/"
                    >
                      <i className="fab fa-vimeo-v"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://linkedin.com/"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://twitter.com/"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://facebook.com/"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </div>
                </div>
                <div className="team-content">
                  <h3 className="team-title">
                    <a href="team-details.html">Marvin McKinney</a>
                  </h3>
                  <span className="team-desig">Founder & CEO</span>
                </div>
                <div className="team-info">
                  <span>
                    <i className="fal fa-file-check"></i>3 Courses
                  </span>
                  <span>
                    <i className="fa-light fa-users"></i>Students 50+
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            {/* Team Card 3 */}
            <div className="team-card team-card-1-2 mt-md-0">
              <div className="team-img-wrap">
                <div className="team-img">
                  <img src="assets/img/team/team_1_3.jpg" alt="Team" />
                </div>
              </div>
              <div className="team-hover-wrap">
                <div className="team-social">
                  <a href="##" className="icon-btn">
                    <i className="far fa-plus"></i>
                  </a>
                  <div className="th-social">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://vimeo.com/"
                    >
                      <i className="fab fa-vimeo-v"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://linkedin.com/"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://twitter.com/"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://facebook.com/"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </div>
                </div>
                <div className="team-content">
                  <h3 className="team-title">
                    <a href="team-details.html">Courtney Henry</a>
                  </h3>
                  <span className="team-desig">Junior Instructor</span>
                </div>
                <div className="team-info">
                  <span>
                    <i className="fal fa-file-check"></i>4 Courses
                  </span>
                  <span>
                    <i className="fa-light fa-users"></i>Students 30+
                  </span>
                </div>
              </div>
            </div>

            {/* Team Card 4 */}
            <div className="team-card team-card-1-2 team-card-1-2-active">
              <div className="team-img-wrap">
                <div className="team-img">
                  <img src="assets/img/team/team_1_4.jpg" alt="Team" />
                </div>
              </div>
              <div className="team-hover-wrap">
                <div className="team-social">
                  <a href="##" className="icon-btn">
                    <i className="far fa-plus"></i>
                  </a>
                  <div className="th-social">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://vimeo.com/"
                    >
                      <i className="fab fa-vimeo-v"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://linkedin.com/"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://twitter.com/"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://facebook.com/"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </div>
                </div>
                <div className="team-content">
                  <h3 className="team-title">
                    <a href="team-details.html">Brooklyn Simmons</a>
                  </h3>
                  <span className="team-desig">Senior Instructor</span>
                </div>
                <div className="team-info">
                  <span>
                    <i className="fal fa-file-check"></i>4 Courses
                  </span>
                  <span>
                    <i className="fa-light fa-users"></i>Students 70+
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
