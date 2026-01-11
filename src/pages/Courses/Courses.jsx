import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import courseArray from "../../courses.js";
import categoriesArray from "../../categories.js";
import styled from "styled-components";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredCourses, setFilteredCourses] = useState([]);

  useEffect(() => {
    setCourses(courseArray);
    setFilteredCourses(courseArray); // default show all courses
  }, []);

  useEffect(() => {
    setCategories(categoriesArray);
  }, []);

  // Filter courses when category changes
  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredCourses(courses);
    } else {
      const filtered = courses.filter(
        (course) => course.category === activeCategory
      );
      setFilteredCourses(filtered);
    }
  }, [activeCategory, courses]);

  return (
    <Wrapper>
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

        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">Our Courses</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Courses</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="space-top space-extra2-bottom">
        <div className="container">
          <div className="row">
            {/* Categories Filter */}
            <div className="categories-filter my-2 text-center">
              <button
                className={activeCategory === "all" ? "active" : ""}
                onClick={() => setActiveCategory("all")}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={activeCategory === cat.id ? "active" : ""}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="col-xl-12 col-lg-12 order-lg-2">
              <div className="th-sort-bar course-sort-bar">
                <div className="row justify-content-between align-items-center">
                  <div className="col-md">
                    <p className="woocommerce-result-count">
                      Showing{" "}
                      <span className="text-theme">
                        {filteredCourses.length} courses
                      </span>{" "}
                      Of {courses.length} Result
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
                {/* ============ Course Grid ============ */}
                <div
                  className="tab-pane fade"
                  id="tab-grid"
                  role="tabpanel"
                  aria-labelledby="tab-shop-grid"
                >
                  <div className="row gy-30">
                    {filteredCourses.map((course, index) => (
                      <div className="col-12" key={index}>
                        <div className="course-grid d-flex align-items-start justify-content-start">
                          <div className="course-img">
                            <img
                              src={course.img}
                              alt="img"
                              style={{ width: "400px", height: "300px" }}
                            />
                            <span className="tag">
                              <i className="fas fa-clock"></i> {course.duration}
                            </span>
                          </div>

                          <div className="course-content w-100">
                            {/* <div className="d-flex justify-content-between">
                              <div className="course-rating">
                                <div
                                  className="star-rating"
                                  role="img"
                                  aria-label={`Rated ${course.rating} out of 5`}
                                >
                                  <span style={{ width: "79%" }}>
                                    Rated{" "}
                                    <strong className="rating">
                                      {course.rating}
                                    </strong>{" "}
                                    out of 5
                                  </span>
                                </div>
                                ({course.reviews})
                              </div>
                              <div className="offer-tag">{course.offer}</div>
                            </div> */}

                            <h3 className="course-title">
                              <Link to="/course-details">{course.title}</Link>
                            </h3>

                            <div className="px-2">
                              <ul>
                                {course.subTitle &&
                                  course.subTitle.map((item, index) => {
                                    return (
                                      <li
                                        key={index}
                                        className="course-title"
                                        style={{ fontSize: "13px" }}
                                      >
                                        {item}
                                      </li>
                                    );
                                  })}
                              </ul>
                            </div>

                            {/* <p className="course-text">{course.description}</p> */}

                            {/* <div className="course-meta style2">
                              <span>
                                <i className="fal fa-file"></i>Lesson{" "}
                                {course.lessons}
                              </span>
                              <span>
                                <i className="fal fa-user"></i>Students{" "}
                                {course.students}
                              </span>
                              <span>
                                <i className="fal fa-chart-simple"></i>
                                {course.level}
                              </span>
                            </div> */}

                            {/* <div className="course-author">
                              <div className="author-info">
                                <img src={course.authorImg} alt="author" />
                                <Link to="/course" className="author-name">
                                  {course.authorName}
                                </Link>
                              </div>
                              <Link to="/course-details" className="link-btn">
                                View Details
                                <i className="fas fa-arrow-right ms-2"></i>
                              </Link>
                            </div> */}

                            {/* <div
                              className="d-flex justify-content-between mt-4"
                              style={{ marginBottom: "20px" }}
                            >
                              <Link
                                to="/course-details"
                                className="th-btn thh-btn style2 border-dark text-dark mb-4"
                              >
                                View Details
                              </Link>

                              <Link
                                to="/course-details"
                                className="th-btn thh-btn mb-4"
                              >
                                Enroll Now
                              </Link>
                            </div> */}
                            <div
                              className="d-flex justify-content-between mt-4 course-action"
                              style={{ marginBottom: "20px" }}
                            >
                              <Link
                                to="/course-details"
                                className="th-btn thh-btn style2 border-dark text-dark"
                              >
                                View Details
                              </Link>

                              <Link
                                to="/course-details"
                                className="th-btn thh-btn"
                              >
                                Enroll Now
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ============ Course List ============ */}
                <div
                  className="tab-pane fade active show"
                  id="tab-list"
                  role="tabpanel"
                  aria-labelledby="tab-shop-list"
                >
                  <div className="row gy-30">
                    {filteredCourses.map((course, index) => (
                      <div className="col-md-6 col-xl-4" key={index}>
                        <div className="course-box style2">
                          <div className="course-img">
                            <img
                              src={course.img}
                              alt="img"
                              style={{ width: "400px", height: "300px" }}
                            />
                            <span className="tag">
                              <i className="fas fa-clock"></i> {course.duration}
                            </span>
                          </div>
                          <div className="course-content">
                            {/* <div className="course-rating">
                              <div
                                className="star-rating"
                                role="img"
                                aria-label={`Rated ${course.rating} out of 5`}
                              >
                                <span style={{ width: "79%" }}>
                                  Rated{" "}
                                  <strong className="rating">
                                    {course.rating}
                                  </strong>{" "}
                                  out of 5
                                </span>
                              </div>
                              ({course.reviews})
                            </div> */}

                            <h3 className="course-title">
                              <Link to="/course-details">{course.title}</Link>
                            </h3>

                            <div className="px-2">
                              <ul>
                                {course.subTitle &&
                                  course.subTitle.map((item, index) => {
                                    return (
                                      <li
                                        key={index}
                                        className="course-title"
                                        style={{ fontSize: "13px" }}
                                      >
                                        {item}
                                      </li>
                                    );
                                  })}
                              </ul>
                            </div>

                            {/* <div className="course-meta">
                              <span>
                                <i className="fal fa-file"></i>Lesson{" "}
                                {course.lessons}
                              </span>
                              <span>
                                <i className="fal fa-user"></i>Students{" "}
                                {course.students}
                              </span>
                              <span>
                                <i className="fal fa-chart-simple"></i>
                                {course.level}
                              </span>
                            </div> */}

                            {/* <div className="course-author d-flex justify-content-between align-items-center">
                              <div className="author-info d-flex align-items-center">
                                <img src={course.authorImg} alt="author" />
                                <Link to="/course" className="author-name ms-2">
                                  {course.authorName}
                                </Link>
                              </div>
                              <div className="offer-tag">{course.offer}</div>
                            </div> */}

                            <div
                              className="d-flex justify-content-between mt-4 course-action"
                              style={{ marginBottom: "20px" }}
                            >
                              <Link
                                to="/course-details"
                                className="th-btn thh-btn style2 border-dark text-dark"
                              >
                                View Details
                              </Link>

                              <Link
                                to="/course-details"
                                className="th-btn thh-btn"
                              >
                                Enroll Now
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* <div className="th-pagination text-center pt-50">
                <ul>
                  <li>
                    <Link to="/blog">01</Link>
                  </li>
                  <li>
                    <Link to="/blog">02</Link>
                  </li>
                  <li>
                    <Link to="/blog">03</Link>
                  </li>
                  <li>
                    <Link to="/blog">
                      <i className="far fa-arrow-right"></i>
                    </Link>
                  </li>
                </ul>
              </div> */}
            </div>

            <div className="col-xl-3 col-lg-4 order-lg-1 d-none">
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
                        id="reviewcheck"
                        name="reviewcheck"
                        type="checkbox"
                      />
                      <label for="reviewcheck">
                        All<span className="checkmark"></span>
                      </label>
                    </li>

                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <input
                          id="reviewcheck"
                          name="reviewcheck"
                          type="checkbox"
                        />
                        <label for="reviewcheck">
                          {cat.title}
                          <span className="checkmark"></span>
                        </label>
                      </li>
                    ))}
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
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .thh-btn {
    padding: 10px 15px !important;
  }

  /* Categories Filter */
  .categories-filter {
    display: flex;
    flex-wrap: wrap;
    justify-content: start;
    gap: 10px;
    margin-bottom: 30px;
  }

  .categories-filter button {
    padding: 8px 20px;
    border: 1px solid #333;
    border-radius: 5px;
    background-color: #fff;
    color: #333;
    font-size: 14px;
    cursor: pointer;
    font-weight: 700;
    font-size: 18px;
    transition: all 0.3s ease;
  }

  .categories-filter button:hover {
    background-color: #0d5ef4; /* theme color */
    color: #fff;
    border-color: #0d5ef4;
  }

  .categories-filter button.active {
    background-color: #0d5ef4; /* theme color */
    color: #fff;
    border-color: #0d5ef4;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .course-action {
    margin-bottom: 20px !important;
  }
`;

export default Courses;
