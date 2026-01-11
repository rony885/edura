// import React from "react";
// import styled from "styled-components";

// const PopularCourses = () => {
//   return (
//     <Wrapper>
//       <section
//         className="space"
//         data-bg-src="assets/img/bg/course_bg_1.png"
//         id="course-sec"
//       >
//         <div className="container">
//           <div className="mb-35 text-center text-md-start">
//             <div className="row align-items-center justify-content-between">
//               <div className="col-md-8">
//                 <div className="title-area mb-md-0">
//                   <span className="sub-title">
//                     <i className="fal fa-book me-2"></i> Popular Courses
//                   </span>
//                   <h2 className="sec-title">Our Popular Courses</h2>
//                 </div>
//               </div>
//               <div className="col-md-auto">
//                 <Link href="course.html" className="th-btn">
//                   View All Courses
//                   <i className="fa-solid fa-arrow-right ms-2"></i>
//                 </Link>
//               </div>
//             </div>
//           </div>
//           <div
//             className="row slider-shadow th-carousel course-slider-1"
//             data-slide-show="4"
//             data-ml-slide-show="3"
//             data-lg-slide-show="3"
//             data-md-slide-show="2"
//             data-sm-slide-show="1"
//             data-arrows="true"
//           >
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_1.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 03 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Education Software and PHP and JS System Script
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 8
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 60+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Max Alexix
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_2.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 02 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Learn Figma – UI/UX Design Essential Training
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 9
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 50+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Kevin Perry
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_3.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 04 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Advanced Android 12 & Kotlin Development Course
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 7
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 30+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Max Alexix
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_4.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 02 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       IT Statistics Data Science and Business Analysis
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 10
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 20+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Kevin Perry
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_1.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 03 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Education Software and PHP and JS System Script
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 8
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 60+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Max Alexix
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_2.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 02 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Learn Figma – UI/UX Design Essential Training
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 9
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 50+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Kevin Perry
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_3.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 04 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       Advanced Android 12 & Kotlin Development Course
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 7
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 30+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Max Alexix
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-6 col-lg-4">
//               <div className="course-box">
//                 <div className="course-img">
//                   <img src="assets/img/course/course_1_4.png" alt="img" />
//                   <span className="tag">
//                     <i className="fas fa-clock"></i> 02 WEEKS
//                   </span>
//                 </div>
//                 <div className="course-content">
//                   <div className="course-rating">
//                     <div
//                       className="star-rating"
//                       role="img"
//                       aria-label="Rated 4.00 out of 5"
//                     >
//                       <span style="width: 79%">
//                         Rated <strong className="rating">4.00</strong> out of 5
//                       </span>
//                     </div>
//                     (4.7)
//                   </div>
//                   <h3 className="course-title">
//                     <Link href="course-details.html">
//                       IT Statistics Data Science and Business Analysis
//                     </Link>
//                   </h3>
//                   <div className="course-meta">
//                     <span>
//                       <i className="fal fa-file"></i>Lesson 10
//                     </span>
//                     <span>
//                       <i className="fal fa-user"></i>Students 20+
//                     </span>
//                     <span>
//                       <i className="fal fa-chart-simple"></i>Beginner
//                     </span>
//                   </div>
//                   <div className="course-author">
//                     <div className="author-info">
//                       <img src="assets/img/course/author.png" alt="author" />
//                       <Link href="course.html" className="author-name">
//                         Kevin Perry
//                       </Link>
//                     </div>
//                     <div className="offer-tag">Free</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </Wrapper>
//   );
// };

// const Wrapper = styled.section``;

// export default PopularCourses;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import courseArray from "../../courses.js";
import categoriesArray from "../../categories.js";

const PopularCourses = () => {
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
      <section
        className="space"
        style={{ backgroundImage: "url('/assets/img/bg/course_bg_1.png')" }}
      >
        <div className="container">
          <div className="mb-35 text-center text-md-start">
            <div className="row align-items-center justify-content-between">
              <div className="col-md-8">
                <div className="title-area mb-md-0">
                  <span className="sub-title">
                    <i className="fal fa-book me-2"></i> Popular Courses
                  </span>
                  <h2 className="sec-title">Our Popular Courses</h2>
                </div>
              </div>
              <div className="col-md-auto">
                <Link to="/course" className="th-btn">
                  View All Courses
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Categories Filter */}
          <div className="categories-filter mb-5 text-center">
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

          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <div className="course-card" key={course.id}>
                <div className="course-img">
                  <img
                    src={course.img}
                    alt={course.title}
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
                      aria-label="Rated 4.00 out of 5"
                    >
                      <span style={{ width: "79%" }}>
                        Rated <strong className="rating">4.00</strong> out of 5
                      </span>
                    </div>
                    (4.7)
                  </div> */}

                  <h3 className="course-title fs-4">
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
                    <span>Lesson {course.lessons}</span>
                    <span>Students {course.students}+</span>
                    <span>{course.level}</span>
                  </div> */}

                  {/* <div className="course-author">
                    <img src={course.authorImg} alt={course.author} />
                    <span>{course.author}</span>
                    <span className="offer-tag">{course.offer}</span>
                  </div> */}

                  <div className="d-flex justify-content-between mt-4 btnn_1">
                    <Link
                      to="/course-details"
                      className="th-btn thh-btn style2 border-dark text-dark"
                    >
                      View Details
                    </Link>

                    <Link
                      to="/course-details"
                      className="th-btn thh-btn btnn_2"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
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
    justify-content: center;
    gap: 10px;
    margin-bottom: 30px;
  }

  .categories-filter button {
    padding: 8px 20px;
    border: 1px solid #ddd;
    border-radius: 5px;
    background-color: #fff;
    color: #333;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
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

  .courses-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    justify-content: start;
  }

  .course-card {
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    width: calc(33.333% - 20px); /* 3 per row */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
  }

  .course-img {
    position: relative;
  }

  .course-img img {
    width: 100%;
    display: block;
  }

  .course-img .tag {
    position: absolute;
    top: 10px;
    left: 10px;
    /* background: #007bff; */
    /* color: #fff; */
    padding: 3px 8px;
    border-radius: 5px;
    font-size: 12px;
  }

  .course-content {
    padding: 15px;
  }

  .course-content .course-rating {
    font-size: 14px;
    margin-bottom: 5px;
    color: #f39c12;
  }

  .course-content .course-title {
    font-size: 18px;
    margin-bottom: 10px;
  }

  .course-meta {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    margin-bottom: 10px;
  }

  .course-author {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .course-author img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-right: 5px;
  }

  /* Responsive */
  @media (max-width: 992px) {
    .course-card {
      width: calc(50% - 15px);
    }
  }

  @media (max-width: 576px) {
    .course-card {
      width: 100%;
    }
  }
  @media (max-width: 320px) {
    .th-btn.style2,
    .btnn_2 {
      /* padding: 8px 12px !important; */
      font-size: 10px;
    }
  }
`;

export default PopularCourses;
