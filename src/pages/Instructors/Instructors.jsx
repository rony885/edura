import React from "react";
import { Link } from "react-router-dom";

const instructorsData = [
  {
    id: 1,
    name: "Hirmar Ubunti",
    designation: "Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_1.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 2,
    name: "Lily Michelle",
    designation: "Senior Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_2.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 3,
    name: "Daniel Thomas",
    designation: "Junior Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_3.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 4,
    name: "Jennifer Patricia",
    designation: "Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_4.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 5,
    name: "Ethan David",
    designation: "Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_5.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 6,
    name: "Michael Richard",
    designation: "Senior Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_6.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 7,
    name: "Linda Elizabeth",
    designation: "Junior Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_7.jpg",
    detailsLink: "/team-details",
  },
  {
    id: 8,
    name: "James Charlie",
    designation: "Instructor",
    courses: 2,
    students: 60,
    img: "assets/img/team/team_1_8.jpg",
    detailsLink: "/team-details",
  },
];

const Instructors = () => {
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
          style={{
            backgroundImage: "url('/assets/img/bg/breadcumb_shape_1_1.png')",
          }}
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
            <h1 className="breadcumb-title">Our Instructors</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Instructors</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="team-area overflow-hidden space">
        <div className="container">
          <div className="row align-items-center gy-4">
            {instructorsData.map((instructor) => {
              return (
                <div key={instructor.id} className="col-sm-6 col-lg-4 col-xl-3">
                  <div className="team-card style3">
                    <div className="team-img-wrap">
                      <div className="team-img">
                        <img src={instructor.img} alt="Team" />
                      </div>
                    </div>
                    <div className="team-hover-wrap">
                      <div className="team-social">
                        <Link to="#" className="icon-btn">
                          <i className="far fa-plus"></i>
                        </Link>
                        <div className="th-social">
                          <Link target="_blank" to="https://vimeo.com/">
                            <i className="fab fa-vimeo-v"></i>
                          </Link>
                          <Link target="_blank" to="https://linkedin.com/">
                            <i className="fab fa-linkedin-in"></i>
                          </Link>
                          <Link target="_blank" to="https://twitter.com/">
                            <i className="fab fa-twitter"></i>
                          </Link>
                          <Link target="_blank" to="https://facebook.com/">
                            <i className="fab fa-facebook-f"></i>
                          </Link>
                        </div>
                      </div>
                      <div className="team-content">
                        <h3 className="team-title">
                          <Link to="/instructor-details">
                            {instructor.name}
                          </Link>
                        </h3>
                        <span className="team-desig">
                          {instructor.designation}
                        </span>
                      </div>
                      <div className="team-info">
                        <span>
                          <i className="fal fa-file-check"></i>
                          {instructor.courses} Courses
                        </span>
                        <span>
                          <i className="fa-light fa-users"></i>Students{" "}
                          {instructor.students}+
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="overflow-hidden position-relative space bg-smoke"
        id="team-sec"
      >
        <div
          className="shape-mockup instructor-bg-shape1 jump d-lg-block d-none"
          data-left="3%"
          data-bottom="30%"
        >
          <img src="/assets/img/normal/blog-3-bg-shape.png" alt="img" />
        </div>
        <div
          className="instructor_bg_shape2 shape-mockup d-xl-block d-none"
          data-left="-15%"
          data-top="3%"
        >
          <img src="/assets/img/normal/instructor_1_shape1.png" alt="img" />
        </div>
        <div className="container">
          <div className="row">
            <div className="col-xl-6 order-xl-2">
              <div className="become-instructor-img mb-5 mb-xl-0 ms-xl-5">
                <img
                  src="/assets/img/normal/become-instructor-thumb.png"
                  alt="img"
                />
              </div>
            </div>
            <div className="col-xl-6 order-xl-1">
              <div className="title-area mb-30">
                <span className="sub-title">
                  <i className="fal fa-book me-1"></i> Instructor
                </span>
                <h2 className="sec-title">
                  Become an Instructor On Our Online Platform.
                </h2>
              </div>
              <div className="row gy-4">
                <div className="col-sm-6">
                  <div className="become-instructor-wrap">
                    <i className="fa-solid fa-badge-check"></i>
                    <h4 className="box-title">Teach your way</h4>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="become-instructor-wrap">
                    <i className="fa-solid fa-badge-check"></i>
                    <h4 className="box-title">Plan your curriculum</h4>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="become-instructor-wrap">
                    <i className="fa-solid fa-badge-check"></i>
                    <h4 className="box-title">Record your video</h4>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="become-instructor-wrap">
                    <i className="fa-solid fa-badge-check"></i>
                    <h4 className="box-title">Launch your course</h4>
                  </div>
                </div>
              </div>
              <Link to="/about" className="th-btn mt-40">
                Get Instructor{" "}
                <i className="fa-regular fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Instructors;
