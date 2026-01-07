import React from "react";
import { Link } from "react-router-dom";

const InstructorDetails = () => {
  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/assets/img/bg/breadcumb-bg.jpg')" }}
        data-overlay="title"
        data-opacity="8"
      >
        <div
          className="breadcumb-shape"
          data-bg-src="/assets/img/bg/breadcumb_shape_1_1.png"
        ></div>
        <div
          className="shape-mockup breadcumb-shape2 jump d-lg-block d-none"
          data-right="30px"
          data-bottom="30px"
        >
          <img src="/assets/img/bg/breadcumb_shape_1_2.png" alt="shape" />
        </div>
        <div
          className="shape-mockup breadcumb-shape3 jump-reverse d-lg-block d-none"
          data-left="50px"
          data-bottom="80px"
        >
          <img src="/assets/img/bg/breadcumb_shape_1_3.png" alt="shape" />
        </div>
        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">Instructor Details</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Instructor Details</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="space">
        <div className="container">
          <div className="team-details-about-info">
            <div className="row gx-40">
              <div className="col-lg-6 position-relative">
                <div className="team-details-thumb">
                  <img
                    src="/assets/img/team/team-details.png"
                    alt="team imagee"
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about-box">
                  <div className="about-info">
                    <h2 className="title">Hirmar Ubunti</h2>
                    <p className="desig">A certified instructor from Edura</p>
                  </div>
                  <div className="th-social style2">
                    <Link target="_blank" to="https://facebook.com/">
                      <i className="fab fa-facebook-f"></i>
                    </Link>
                    <Link target="_blank" to="https://twitter.com/">
                      <i className="fab fa-twitter"></i>
                    </Link>
                    <Link target="_blank" to="https://instagram.com/">
                      <i className="fab fa-instagram"></i>
                    </Link>
                    <Link target="_blank" to="https://linkedin.com/">
                      <i className="fab fa-linkedin-in"></i>
                    </Link>
                  </div>
                </div>
                <p>
                  I’m Web Developer. I’m Link English and all Teacher with Link
                  serious love for teaching. Leverage agile frameworks provide
                  robust synopsis higher leveler overviewed. Iterative and
                  approaches to corporate and strategy's foster collaborative
                  thinking.
                </p>
                <div className="about-quality">
                  <div className="quality-box">
                    <span className="quality-text">Course: 4</span>
                    <span className="quality-text">Students: 50</span>
                  </div>
                  <div className="quality-box">
                    <span className="quality-text">Reviews:</span>
                    <div className="course-rating">
                      <div
                        className="star-rating"
                        role="img"
                        aria-label="Rated 4.00 out of 5"
                      >
                        <span style={{ width: "79%" }}>
                          Rated <strong className="rating">4.00</strong> out of
                          5
                        </span>
                      </div>
                      4.00 (70)
                    </div>
                  </div>
                  <div className="quality-box">
                    <span className="quality-text">Experiance:</span>
                    <span className="quality-text">10 Years</span>
                  </div>
                </div>
                <div className="about-contact-wrap">
                  <div className="about-contact">
                    <div className="about-contact-icon">
                      <i className="fas fa-phone"></i>
                    </div>
                    <div className="about-contact-details">
                      <span className="about-contact-subtitle">
                        Call Any Time:
                      </span>
                      <h6 className="about-contact-title">+(963) 2145 3654</h6>
                    </div>
                  </div>
                  <div className="about-contact">
                    <div className="about-contact-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="about-contact-details">
                      <span className="about-contact-subtitle">
                        Mail Any Time:
                      </span>
                      <h6 className="about-contact-title">
                        hirmarubunti@gmail.com
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-top">
            <div className="row">
              <div className="col-lg-8">
                <h3 className="title h4 fw-semibold mt-n1">Biography</h3>
                <p>
                  The curriculum of the certification program covers Link wide
                  range of topics relevant to the field, providing Link
                  well-rounded education and preparing candidates to excel in
                  their chosen profession. It may include lectures, interactive
                  sessions, case studies, hands-on projects, and assessments to
                  evaluate the candidates' understanding and proficiency.
                </p>
                <p className="mb-30">
                  To be eligible for the candidates may need to fulfill certain
                  prerequisite such as completing specific courses, possessing
                  relevant work experience, or holding Link related degree or
                  certification.
                </p>
                <div className="row gy-4 mb-60">
                  <div className="col-md-4">
                    <div className="skill-card">
                      <h4 className="skill-card-number">
                        <span className="counter-number">100</span>%
                      </h4>
                      <p className="skill-card-title">Professional Teacher</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="skill-card">
                      <h4 className="skill-card-number">
                        <span className="counter-number">22</span>
                      </h4>
                      <p className="skill-card-title">
                        Best Teacher Awards Win
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="skill-card">
                      <h4 className="skill-card-number">
                        <span className="counter-number">10</span>
                      </h4>
                      <p className="skill-card-title">Government Certificate</p>
                    </div>
                  </div>
                </div>
                <h3 className="title h4 fw-semibold mt-n1">
                  Education Qualification
                </h3>
                <p>
                  I’ve spent years figuring out the to teaching technical skills
                  in Link classroom environment, and I’m really excited to
                  finally share my expertise with you. I can confidently say
                  that my online courses are doubt the most comprehensive ones
                  on the market.
                </p>
                <div className="checklist style5 mt-30">
                  <ul>
                    <li>
                      <i className="fa-solid fa-file-certificate text-theme me-2"></i>
                      B.S. State University of New York, United States of
                      America, M.A.C. Ph.D. Urbana-Champaign
                    </li>
                    <li>
                      <i className="fa-solid fa-file-certificate text-theme me-2"></i>
                      B.S. State University of California, United States of
                      America, B.S.C. Ph.D. Urbana-Champaign
                    </li>
                    <li>
                      <i className="fa-solid fa-file-certificate text-theme me-2"></i>
                      B.S. State University of Las Vegas, United States of
                      America, B.S.S. Ph.D. Urbana-Champaign
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4">
                <form
                  action="https://html.themehour.net/edura/demo/mail.php"
                  method="POST"
                  className="th-team-form bg-smoke ajax-contact mt-50 mt-lg-0"
                >
                  <div className="form-title mb-30 text-center">
                    <h3 className="fw-semibold mt-n1">Quick Contact</h3>
                    <p>
                      Feel free to contact us through Twitter or Facebook if you
                      prefer!
                    </p>
                  </div>
                  <div className="row">
                    <div className="col-12">
                      <div className="form-group">
                        <input
                          type="text"
                          placeholder="Your Name"
                          className="form-control style-white"
                        />
                        <i className="fal fa-user"></i>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <input
                          type="mail"
                          placeholder="Your Email"
                          className="form-control style-white"
                        />
                        <i className="fal fa-envelope"></i>
                      </div>
                    </div>
                    <div className="col-12 form-group">
                      <select
                        name="subject"
                        id="subject"
                        className="form-select style-white single-select nice-select"
                      >
                        <option
                          value=""
                          disabled="disabled"
                          selected="selected"
                          hidden
                        >
                          Subjects
                        </option>
                        <option value="languageclass">Language Class</option>
                        <option value="mathematicsclass">
                          Mathematics Class
                        </option>
                        <option value="kidsonlineclass">
                          Kids Online Class
                        </option>
                        <option value="practicalclasses">
                          Practical Classes
                        </option>
                      </select>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <input
                          type="number"
                          placeholder="Phone Number"
                          className="form-control style-white"
                        />
                        <i className="fal fa-phone-flip"></i>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <textarea
                          placeholder="Write Message..."
                          className="form-control style-white"
                        ></textarea>
                        <i className="fal fa-pencil"></i>
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="th-btn w-100">
                        Send Massage <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InstructorDetails;
