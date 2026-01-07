import React from "react";
import { Link } from "react-router-dom";

const Courses = () => {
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
        ></div>
        <div
          className="shape-mockup breadcumb-shape2 jump d-lg-block d-none"
          data-right="30px"
          data-bottom="30px"
        >
          <img src="assets/img/bg/breadcumb_shape_1_2.png" alt="shape" />
        </div>
        <div
          className="shape-mockup breadcumb-shape3 jump-reverse d-lg-block d-none"
          data-left="50px"
          data-bottom="80px"
        >
          <img src="assets/img/bg/breadcumb_shape_1_3.png" alt="shape" />
        </div>
        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">Courses Page</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="index-2.html">Home</Link>
              </li>
              <li>Courses</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="space-top space-extra2-bottom">
        <div className="container">
          <div className="row">
            <div className="col-xl-9 col-lg-8 order-lg-2">
              <div className="th-sort-bar course-sort-bar">
                <div className="row justify-content-between align-items-center">
                  <div className="col-md">
                    <p className="woocommerce-result-count">
                      Showing <span className="text-theme">12 courses</span> Of
                      16 Result
                    </p>
                  </div>
                  <div className="col-md-auto">
                    <div className="nav" role="tablist">
                      <Link
                        className="active"
                        to="#"
                        id="tab-shop-list"
                        data-bs-toggle="tab"
                        data-bs-target="#tab-list"
                        role="tab"
                        aria-controls="tab-grid"
                        aria-selected="false"
                      >
                        <i className="fa-solid fa-grid-2 me-2"></i>Grid
                      </Link>
                      <Link
                        to="#"
                        id="tab-shop-grid"
                        data-bs-toggle="tab"
                        data-bs-target="#tab-grid"
                        role="tab"
                        aria-controls="tab-grid"
                        aria-selected="true"
                      >
                        <i className="fa-solid fa-list me-2"></i>List
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-content" id="nav-tabContent">
                <div
                  className="tab-pane fade"
                  id="tab-grid"
                  role="tabpanel"
                  aria-labelledby="tab-shop-grid"
                >
                  <div className="row gy-30">
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_1.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 03 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span style={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Education Software and PHP and JS System Script
                            </Link>
                          </h3>
                          <p className="course-text">
                            We are committed to making Link positive impact on
                            education globally. Through our initiatives, we aim
                            to bridge educational gaps, improve learning
                            outcomes.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 8
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 60+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_2.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span tyle={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Learn Figma – UI/UX Design Essential Training
                            </Link>
                          </h3>
                          <p className="course-text">
                            Through our initiatives, we aim to bridge
                            educational gaps. We are committed to making Link
                            positive impact on education globally improve
                            learning outcomes.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 9
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 50+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_3.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 04 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span tyle={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Advanced Android 12 & Kotlin Development Course
                            </Link>
                          </h3>
                          <p className="course-text">
                            We aim to bridge educational gaps, improve learning
                            outcomes. We are committed to making Link positive
                            impact on education globally, through our
                            initiatives.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 7
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 30+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_4.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span tyle={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              IT Statistics Data Science and Business Analysis
                            </Link>
                          </h3>
                          <p className="course-text">
                            We are committed to making Link positive impact on
                            education globally. Through our initiatives, we aim
                            to bridge educational gaps, improve learning
                            outcomes.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 10
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 20+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_5.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 03 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span tyle={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              The Complete HTML & CSS Bootcamp 2023 Edition
                            </Link>
                          </h3>
                          <p className="course-text">
                            Through our initiatives, we aim to bridge
                            educational gaps. We are committed to making Link
                            positive impact on education globally improve
                            learning outcomes.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 8
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 60+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="course-grid">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_2_6.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="d-flex justify-content-between">
                            <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label="Rated 4.00 out of 5"
                              >
                                <span tyle={{ width: "79%" }}>
                                  Rated <strong className="rating">4.00</strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              (4.7)
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Fashion Photography From To Professional Courses
                            </Link>
                          </h3>
                          <p className="course-text">
                            We aim to bridge educational gaps, improve learning
                            outcomes. We are committed to making Link positive
                            impact on education globally, through our
                            initiatives.
                          </p>
                          <div className="course-meta style2">
                            <span>
                              <i className="fal fa-file"></i>Lesson 9
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 50+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <Link to="course-details.html" className="link-btn">
                              View Details
                              <i className="fas fa-arrow-right ms-2"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade active show"
                  id="tab-list"
                  role="tabpanel"
                  aria-labelledby="tab-shop-list"
                >
                  <div className="row gy-30">
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_1.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 03 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Education Software and PHP and JS System Script
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 8
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 60+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_2.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Learn Figma – UI/UX Design Essential Training
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 9
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 50+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_3.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 04 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Advanced Android 12 & Kotlin Development Course
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 7
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 30+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_4.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              IT Statistics Data Science and Business Analysis
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 10
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 20+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_5.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 03 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              The Complete HTML & CSS Bootcamp 2023 Edition
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 8
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 60+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_6.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Great Graphical Design That Catches Eyes
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 9
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 50+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_7.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 04 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Marketing 2023: Complete Guide To Social Growth
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 7
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 30+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_8.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              The complete business plan course includes 20+
                              template
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 10
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 20+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_9.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 03 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Fashion Photography From To Professional Courses
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 8
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 60+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_10.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Fashion and Luxury Fashion In A Changing
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 9
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 50+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_11.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 04 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Best Statistics Data Science & Business Analysis
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 7
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 30+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Max Alexix
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4">
                      <div className="course-box style2">
                        <div className="course-img">
                          <img
                            src="assets/img/course/course_1_12.png"
                            alt="img"
                          />
                          <span className="tag">
                            <i className="fas fa-clock"></i> 02 WEEKS
                          </span>
                        </div>
                        <div className="course-content">
                          <div className="course-rating">
                            <div
                              className="star-rating"
                              role="img"
                              aria-label="Rated 4.00 out of 5"
                            >
                              <span tyle={{ width: "79%" }}>
                                Rated <strong className="rating">4.00</strong>{" "}
                                out of 5
                              </span>
                            </div>
                            (4.7)
                          </div>
                          <h3 className="course-title">
                            <Link to="course-details.html">
                              Angular with Nodejs Fullstack Development
                            </Link>
                          </h3>
                          <div className="course-meta">
                            <span>
                              <i className="fal fa-file"></i>Lesson 10
                            </span>
                            <span>
                              <i className="fal fa-user"></i>Students 20+
                            </span>
                            <span>
                              <i className="fal fa-chart-simple"></i>Beginner
                            </span>
                          </div>
                          <div className="course-author">
                            <div className="author-info">
                              <img
                                src="assets/img/course/author.png"
                                alt="author"
                              />
                              <Link to="course.html" className="author-name">
                                Kevin Perry
                              </Link>
                            </div>
                            <div className="offer-tag">Free</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="th-pagination text-center pt-50">
                <ul>
                  <li>
                    <Link to="blog.html">01</Link>
                  </li>
                  <li>
                    <Link to="blog.html">02</Link>
                  </li>
                  <li>
                    <Link to="blog.html">03</Link>
                  </li>
                  <li>
                    <Link to="blog.html">
                      <i className="far fa-arrow-right"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="col-xl-3 col-lg-4 order-lg-1">
              <aside className="sidebar-area sidebar-shop">
                <div className="widget widget_search">
                  <form className="search-form">
                    <input type="text" placeholder="Search Product..." />
                    <button type="submit">
                      <i className="far fa-search"></i>
                    </button>
                  </form>
                </div>
                <div className="widget widget_categories style2">
                  <h3 className="widget_title">Categories</h3>
                  <ul>
                    <li>
                      <input
                        id="beginnercheck"
                        name="beginnercheck"
                        type="checkbox"
                        checked="checked"
                      />
                      <label for="beginnercheck">
                        Beginner<span className="checkmark"></span>
                      </label>
                      <ul className="sub-cat">
                        <li>
                          <input
                            id="designcheck"
                            name="designcheck"
                            type="checkbox"
                            checked="checked"
                          />
                          <label for="designcheck">
                            Design<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="devcheck"
                            name="devcheck"
                            type="checkbox"
                          />
                          <label for="devcheck">
                            Development<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="photocheck"
                            name="photocheck"
                            type="checkbox"
                          />
                          <label for="photocheck">
                            Photography<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="musiccheck"
                            name="musiccheck"
                            type="checkbox"
                          />
                          <label for="musiccheck">
                            Music<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="cookingcheck"
                            name="cookingcheck"
                            type="checkbox"
                          />
                          <label for="cookingcheck">
                            Cooking<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="financecheck"
                            name="financecheck"
                            type="checkbox"
                          />
                          <label for="financecheck">
                            Finance<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="healthcheck"
                            name="healthcheck"
                            type="checkbox"
                          />
                          <label for="healthcheck">
                            Health<span className="checkmark"></span>
                          </label>
                        </li>
                        <li>
                          <input
                            id="teccheck"
                            name="teccheck"
                            type="checkbox"
                          />
                          <label for="teccheck">
                            Technology<span className="checkmark"></span>
                          </label>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <input
                        id="reviewcheck"
                        name="reviewcheck"
                        type="checkbox"
                      />
                      <label for="reviewcheck">
                        Intermediate<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="reviewcheck"
                        name="reviewcheck"
                        type="checkbox"
                      />
                      <label for="reviewcheck">
                        Experts<span className="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="widget widget_price_filter style2">
                  <h4 className="widget_title">Price Level</h4>
                  <ul>
                    <li>
                      <input
                        id="freecheck"
                        name="freecheck"
                        type="checkbox"
                        checked="checked"
                      />
                      <label for="freecheck">
                        Free<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input id="paidcheck" name="paidcheck" type="checkbox" />
                      <label for="paidcheck">
                        Paid<span className="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="widget widget_time_duration style2">
                  <h4 className="widget_title">Time Duration</h4>
                  <ul>
                    <li>
                      <input
                        id="timecheck1"
                        name="timecheck1"
                        type="checkbox"
                      />
                      <label for="timecheck1">
                        6+hours (15)<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="timecheck2"
                        name="timecheck2"
                        type="checkbox"
                      />
                      <label for="timecheck2">
                        6+hours (15)<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="timecheck3"
                        name="timecheck3"
                        type="checkbox"
                      />
                      <label for="timecheck3">
                        6+hours (15)<span className="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="widget widget_instructor style2">
                  <h4 className="widget_title">Our Instructor</h4>
                  <ul>
                    <li>
                      <input
                        id="instructor1"
                        name="instructor1"
                        type="checkbox"
                      />
                      <label for="instructor1">
                        David Smith<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="instructor2"
                        name="instructor2"
                        type="checkbox"
                      />
                      <label for="instructor2">
                        Alex Jender<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="instructor3"
                        name="instructor3"
                        type="checkbox"
                      />
                      <label for="instructor3">
                        Lillian Wasla<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="instructor4"
                        name="instructor4"
                        type="checkbox"
                      />
                      <label for="instructor4">
                        Kiara Desuza<span className="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <input
                        id="instructor5"
                        name="instructor5"
                        type="checkbox"
                      />
                      <label for="instructor5">
                        Liam Anton<span className="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;
