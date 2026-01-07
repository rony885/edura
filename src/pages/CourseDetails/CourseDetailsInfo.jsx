import React from "react";
import { Link } from "react-router-dom";

const CourseDetailsInfo = () => {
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
            <h1 className="breadcumb-title">Courses Details</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Courses Details</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="space-top space-extra2-bottom">
        <div className="container">
          <div className="row">
            <div className="col-xxl-9 col-lg-8">
              <div className="course-single">
                <div className="course-single-top">
                  <div className="course-img">
                    <img
                      src="assets/img/course/course-details.png"
                      alt="Course Imagee"
                    />
                    <span className="tag">
                      <i className="fas fa-clock"></i> 03 WEEKS
                    </span>
                    <span className="tag bg-theme">BEST SELLER</span>
                  </div>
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
                  <h2 className="course-title">
                    Education Software and PHP and JS System Script
                  </h2>
                  <ul className="course-single-meta">
                    <li className="course-single-meta-author">
                      <img src="assets/img/course/author2.png" alt="author" />
                      <span>
                        <span className="meta-title">Instructor: </span>
                        <Link to="/course">Max Alexix</Link>
                      </span>
                    </li>
                    <li>
                      <span className="meta-title">Category: </span>
                      <Link to="/course">Web Development</Link>
                    </li>
                    <li>
                      <span className="meta-title">Last Update: </span>
                      <Link to="/course">20 Jun, 2023</Link>
                    </li>
                    <li>
                      <span className="meta-title">Review:</span>
                      <div className="course-rating">
                        <div
                          className="star-rating"
                          role="img"
                          aria-label="Rated 4.00 out of 5"
                        >
                          <span style={{ width: "80%" }}>
                            Rated <strong className="rating">4.00</strong> out
                            of 5
                          </span>
                        </div>
                        (4.00)
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="course-single-bottom">
                  <ul className="nav course-tab" id="courseTab" role="tablist">
                    <li className="nav-item" role="presentation">
                      <Link
                        className="nav-link active"
                        id="description-tab"
                        data-bs-toggle="tab"
                        to="#Coursedescription"
                        role="tab"
                        aria-controls="Coursedescription"
                        aria-selected="true"
                      >
                        <i className="fa-regular fa-bookmark"></i>Overview
                      </Link>
                    </li>
                    <li className="nav-item" role="presentation">
                      <Link
                        className="nav-link"
                        id="curriculam-tab"
                        data-bs-toggle="tab"
                        to="#curriculam"
                        role="tab"
                        aria-controls="curriculam"
                        aria-selected="false"
                      >
                        <i className="fa-regular fa-book"></i>Curriculam
                      </Link>
                    </li>
                    <li className="nav-item" role="presentation">
                      <Link
                        className="nav-link"
                        id="instructor-tab"
                        data-bs-toggle="tab"
                        to="#instructor"
                        role="tab"
                        aria-controls="instructor"
                        aria-selected="false"
                      >
                        <i className="fa-regular fa-user"></i>Instructor
                      </Link>
                    </li>
                    <li className="nav-item" role="presentation">
                      <Link
                        className="nav-link"
                        id="reviews-tab"
                        data-bs-toggle="tab"
                        to="#reviews"
                        role="tab"
                        aria-controls="reviews"
                        aria-selected="false"
                      >
                        <i className="fa-regular fa-star-sharp"></i>Reviews
                      </Link>
                    </li>
                  </ul>
                  <div className="tab-content" id="productTabContent">
                    <div
                      className="tab-pane fade show active"
                      id="Coursedescription"
                      role="tabpanel"
                      aria-labelledby="description-tab"
                    >
                      <div className="course-description">
                        <h5 className="h5">Description</h5>
                        <p>
                          Rapidiously develop parallel e-markets via worldwide
                          paradigms. Quickly synergize cutting-edge scenarios
                          and professional results. Assertively deliver
                          cross-media results before client-centric results.
                          Uniquely initiate intuitive communities through
                          process-centric internal or "organic" sources.
                          Energistically reinvent distinctive value via parallel
                          services. Phosfluorescently deploy extensive paradigms
                          vis-Link-vis cross-unit manufactured products.
                          Uniquely coordinate impactful services whereas team
                          building e-services. Globally grow multimedia based
                          benefits vis-Link-vis client-based niches.
                        </p>
                        <p>
                          Professionally expedite synergistic technology without
                          out-of-the-box human capital. Enthusiastically
                          coordinate state of the art leadership after
                          professional manufactured products. Distinctively
                          enhance future-proof e-services whereas functionalized
                          partnerships. Quickly streamline focused paradigms via
                          orthogonal "outside the box" thinking. Rapidiously
                          administrate 2.0 total linkage for cross-platform
                          channels.
                        </p>
                        <h5 className="h5 mt-40">What Will You Learn?</h5>
                        <p>
                          Quickly synergize cutting-edge scenarios and
                          professional results. Assertively deliver cross-media
                          results before client-centric results. Uniquely
                          initiate intuitive communities through process-centric
                          internal or "organic" sources. Energistically reinvent
                          distinctive value via parallel services extensive
                          paradigms cross-unit manufactured products.
                        </p>
                        <div className="row mt-25">
                          <div className="col-lg-6">
                            <div className="checklist mb-4">
                              <ul>
                                <li>Learn Figma Basic to Advanced Design</li>
                                <li>
                                  Justo non mauris pretium at tempor justo.
                                </li>
                                <li>Phasellus enim magna, varius et comm.</li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="checklist">
                              <ul>
                                <li>Ut nullar Tellus, leafed eulimid pellet</li>
                                <li>Phaseolus denim magna various.</li>
                                <li>Sed consequent just non mauri's.</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <h5 className="h5 mt-40">Certification</h5>
                        <p>
                          It is designed to validate the knowledge, skills, and
                          competencies of individuals in Link specific area of
                          study or professional field. The certification program
                          is meticulously designed to ensure that candidates
                          have acquired Link comprehensive understanding of the
                          subject matter. It encompasses both theoretical
                          knowledge and practical application, allowing
                          candidates to demonstrate their expertise in
                          real-world scenarios.
                        </p>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="curriculam"
                      role="tabpanel"
                      aria-labelledby="curriculam-tab"
                    >
                      <div className="course-curriculam">
                        <h5 className="h5">The Course Curriculam</h5>
                        <p className="mb-30">
                          Grursus mal suada faci lisis Lorem ipsum dolarorit
                          more ametion consectetur elit. Vesti at bulum nec odio
                          aea the dumm ipsumm ipsum that dolocons rsus mal suada
                          and fadolorit to the consectetur elit. All the Lorem
                          Ipsum generators on the Internet tend to repeat that
                          predefined chunks as necessary, making this the first
                          true dummy generator on the Internet.
                        </p>
                        <div className="checklist mb-1">
                          <ul>
                            <li>
                              How to use social media to reach local, national
                              and international audiences
                            </li>
                            <li>
                              How to set up and market events, using online
                              tools, so you no longer depend
                            </li>
                            <li>
                              How to create and run online shows, adapt your
                              performance techniques and
                            </li>
                            <li>
                              Mentoring and troubleshooting and post-training
                              support from Jason
                            </li>
                            <li>
                              How to use social media to reach local, national
                              and international audiences
                            </li>
                            <li>
                              How to set up and market events, using online
                              tools
                            </li>
                            <li>
                              Adapt your performance techniques and manage your
                              audience throughout
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="instructor"
                      role="tabpanel"
                      aria-labelledby="instructor-tab"
                    >
                      <div className="course-instructor">
                        <div className="course-author-box">
                          <div className="auhtor-img">
                            <img
                              src="assets/img/team/team_2_1.jpg"
                              alt="Author Imagee"
                            />
                          </div>
                          <div className="media-body">
                            <h3 className="author-name">
                              <Link className="text-inherit" to="/team-details">
                                Kevin Perry
                              </Link>
                            </h3>
                            <p className="author-text">
                              Optimize resource eveling innoation whereas
                              visionary value. Compellingly engage extensible
                              process with business process improvements.
                            </p>
                            <div className="author-meta">
                              <Link to="/course">
                                <i className="fal fa-file-video"></i>4 Courses
                              </Link>
                              <span>
                                <i className="fal fa-users"></i>2500 Students
                              </span>
                            </div>
                            <div className="th-social">
                              <Link to="https://facebook.com/" target="_blank">
                                <i className="fab fa-facebook-f"></i>
                              </Link>
                              <Link to="https://twitter.com/" target="_blank">
                                <i className="fab fa-twitter"></i>
                              </Link>
                              <Link to="https://linkedin.com/" target="_blank">
                                <i className="fab fa-linkedin-in"></i>
                              </Link>
                              <Link to="https://instagram.com/" target="_blank">
                                <i className="fab fa-instagram"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="reviews"
                      role="tabpanel"
                      aria-labelledby="reviews-tab"
                    >
                      <div className="course-Reviews">
                        <div className="th-comments-wrap">
                          <ul className="comment-list">
                            <li className="review th-comment-item">
                              <div className="th-post-comment">
                                <div className="comment-avater">
                                  <img
                                    src="assets/img/blog/comment-author-3.jpg"
                                    alt="Comment Author"
                                  />
                                </div>
                                <div className="comment-content">
                                  <h4 className="name">Mark Jack</h4>
                                  <span className="commented-on">
                                    <i className="fal fa-calendar-alt"></i>22
                                    April, 2022
                                  </span>
                                  <div
                                    className="star-rating"
                                    role="img"
                                    aria-label="Rated 5.00 out of 5"
                                  >
                                    <span style={{ width: "100%" }}>
                                      Rated
                                      <strong className="rating">
                                        5.00
                                      </strong>{" "}
                                      out of 5 based on
                                      <span className="rating">1</span> customer
                                      rating
                                    </span>
                                  </div>
                                  <p className="text">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation ullamco
                                  </p>
                                </div>
                              </div>
                            </li>
                            <li className="review th-comment-item">
                              <div className="th-post-comment">
                                <div className="comment-avater">
                                  <img
                                    src="assets/img/blog/comment-author-2.jpg"
                                    alt="Comment Author"
                                  />
                                </div>
                                <div className="comment-content">
                                  <h4 className="name">Alexa Deo</h4>
                                  <span className="commented-on">
                                    <i className="fal fa-calendar-alt"></i>26
                                    April, 2022
                                  </span>
                                  <div
                                    className="star-rating"
                                    role="img"
                                    aria-label="Rated 5.00 out of 5"
                                  >
                                    <span style={{ width: "100%" }}>
                                      Rated
                                      <strong className="rating">
                                        5.00
                                      </strong>{" "}
                                      out of 5 based on
                                      <span className="rating">1</span> customer
                                      rating
                                    </span>
                                  </div>
                                  <p className="text">
                                    The purpose of lorem ipsum is to create Link
                                    natural looking block of text (sentence,
                                    paragraph, page, etc.) that doesn't distract
                                    from the layout. A practice not without
                                    controversy, laying out pages.
                                  </p>
                                </div>
                              </div>
                            </li>
                            <li className="review th-comment-item">
                              <div className="th-post-comment">
                                <div className="comment-avater">
                                  <img
                                    src="assets/img/blog/comment-author-1.jpg"
                                    alt="Comment Author"
                                  />
                                </div>
                                <div className="comment-content">
                                  <h4 className="name">Tara sing</h4>
                                  <span className="commented-on">
                                    <i className="fal fa-calendar-alt"></i>26
                                    April, 2022
                                  </span>
                                  <div
                                    className="star-rating"
                                    role="img"
                                    aria-label="Rated 5.00 out of 5"
                                  >
                                    <span style={{ width: "100%" }}>
                                      Rated
                                      <strong className="rating">
                                        5.00
                                      </strong>{" "}
                                      out of 5 based on
                                      <span className="rating">1</span> customer
                                      rating
                                    </span>
                                  </div>
                                  <p className="text">
                                    The passage experienced Link surge in
                                    popularity during the 1960s when Letraset
                                    used it on their dry-transfer sheets, and
                                    again during the 90s as desktop publishers
                                    bundled the text with their software.
                                  </p>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                        <div className="th-comment-form">
                          <div className="form-title">
                            <h3 className="blog-inner-title">Add a review</h3>
                          </div>
                          <div className="row">
                            <div className="form-group rating-select d-flex align-items-center">
                              <label>Your Rating</label>
                              <p className="stars">
                                <span>
                                  <Link className="star-1" to="#">
                                    1
                                  </Link>
                                  <Link className="star-2" to="#">
                                    2
                                  </Link>
                                  <Link className="star-3" to="#">
                                    3
                                  </Link>
                                  <Link className="star-4" to="#">
                                    4
                                  </Link>
                                  <Link className="star-5" to="#">
                                    5
                                  </Link>
                                </span>
                              </p>
                            </div>
                            <div className="col-12 form-group">
                              <textarea
                                placeholder="Write a Message"
                                className="form-control"
                              ></textarea>
                              <i className="text-title far fa-pencil-alt"></i>
                            </div>
                            <div className="col-md-6 form-group">
                              <input
                                type="text"
                                placeholder="Your Name"
                                className="form-control"
                              />
                              <i className="text-title far fa-user"></i>
                            </div>
                            <div className="col-md-6 form-group">
                              <input
                                type="text"
                                placeholder="Your Email"
                                className="form-control"
                              />
                              <i className="text-title far fa-envelope"></i>
                            </div>
                            <div className="col-12 form-group">
                              <input
                                id="reviewcheck"
                                name="reviewcheck"
                                type="checkbox"
                              />
                              <label for="reviewcheck">
                                Save my name, email, and website in this browser
                                for the next time I comment.
                                <span className="checkmark"></span>
                              </label>
                            </div>
                            <div className="col-12 form-group mb-0">
                              <button className="th-btn">
                                Post Review
                                <i className="far fa-arrow-right ms-1"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-3 col-lg-4">
              <aside className="sidebar-area">
                <div className="widget widget_info">
                  <div className="th-video">
                    <img src="assets/img/widget/video_1.jpg" alt="video" />
                    <Link
                      to="https://www.youtube.com/watch?v=_sI_Ps7JSEk"
                      className="play-btn popup-video"
                    >
                      <i className="fas fa-play"></i>
                    </Link>
                  </div>
                  <span className="h4 course-price">
                    $90.00 <span className="tag">25% Off</span>
                  </span>
                  <Link to="/cart" className="th-btn">
                    Add To Cart
                  </Link>
                  <Link to="/cart" className="th-btn style4">
                    Buy Now
                  </Link>
                  <h3 className="widget_title">Course Information</h3>
                  <div className="info-list">
                    <ul>
                      <li>
                        <i className="fa-light fa-user"></i>
                        <strong>Instructor: </strong>
                        <span>Kevin Perry</span>
                      </li>
                      <li>
                        <i className="fa-light fa-file"></i>{" "}
                        <strong>Lessons: </strong>
                        <span>8</span>
                      </li>
                      <li>
                        <i className="fa-light fa-clock"></i>
                        <strong>Duration: </strong>
                        <span>15h 30m 36s</span>
                      </li>
                      <li>
                        <i className="fa-light fa-tag"></i>
                        <strong>Course level: </strong>
                        <span>Beginners</span>
                      </li>
                      <li>
                        <i className="fa-light fa-globe"></i>
                        <strong>Language: </strong>
                        <span>English</span>
                      </li>
                      <li>
                        <i className="fa-light fa-puzzle-piece"></i>
                        <strong>Quizzes: </strong>
                        <span>04</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="https://www.linkedin.com/"
                    className="th-btn style6 mt-35 mb-0"
                  >
                    <i className="far fa-share-nodes me-2"></i>Share This Course
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseDetailsInfo;
