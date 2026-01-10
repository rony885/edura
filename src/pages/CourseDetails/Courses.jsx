import React, { useRef } from "react";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const courses = [
  {
    id: 1,
    img: "assets/img/course/course_1_1.png",
    weeks: "03 WEEKS",
    title: "Education Software and PHP and JS System Script",
    lessons: "Lesson 8",
    students: "60+",
    author: "Max Alexix",
  },
  {
    id: 2,
    img: "assets/img/course/course_1_2.png",
    weeks: "02 WEEKS",
    title: "Learn Figma – UI/UX Design Essential Training",
    lessons: "Lesson 9",
    students: "50+",
    author: "Kevin Perry",
  },
  {
    id: 3,
    img: "assets/img/course/course_1_3.png",
    weeks: "04 WEEKS",
    title: "Advanced Android 12 & Kotlin Development Course",
    lessons: "Lesson 7",
    students: "30+",
    author: "Max Alexix",
  },
  {
    id: 4,
    img: "assets/img/course/course_1_4.png",
    weeks: "02 WEEKS",
    title: "IT Statistics Data Science and Business Analysis",
    lessons: "Lesson 10",
    students: "20+",
    author: "Kevin Perry",
  },
  {
    id: 5,
    img: "assets/img/course/course_1_1.png",
    weeks: "03 WEEKS",
    title: "Education Software and PHP and JS System Script",
    lessons: "Lesson 8",
    students: "60+",
    author: "Max Alexix",
  },
  {
    id: 6,
    img: "assets/img/course/course_1_3.png",
    weeks: "04 WEEKS",
    title: "Advanced Android 12 & Kotlin Development Course",
    lessons: "Lesson 7",
    students: "30+",
    author: "Max Alexix",
  },
];

const Courses = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <Wrapper>
      <section className="space-bottom course-section">
        <div className="container">
          {/* HEADER */}
          <div className="course-header">
            <div className="title-area">
              <span className="sub-title">
                <i className="fal fa-book me-2"></i> Related Courses
              </span>
              <h2 className="sec-title">Courses You May Like</h2>
            </div>

            {/* OUTSIDE BUTTONS */}
            <div className="slider-controls">
              <button ref={prevRef} className="slider-btn">
                <i className="fal fa-arrow-left"></i>
              </button>
              <button ref={nextRef} className="slider-btn">
                <i className="fal fa-arrow-right"></i>
              </button>
            </div>
          </div>

          {/* SLIDER */}
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={4}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            className="course-slider"
          >
            {courses.map((course, index) => (
              <SwiperSlide key={index}>
                <div className="course-box style2">
                  <div className="course-img">
                    <img src={course.img} alt="course" />
                    <span className="tag">
                      <i className="fas fa-clock"></i> {course.weeks}
                    </span>
                  </div>

                  <div className="course-content">
                    <div className="course-rating">(4.7)</div>

                    <h3 className="course-title">
                      <a href="course-details.html">{course.title}</a>
                    </h3>

                    <div className="course-meta">
                      <span>
                        <i className="fal fa-file"></i> {course.lessons}
                      </span>
                      <span>
                        <i className="fal fa-user"></i> Students{" "}
                        {course.students}
                      </span>
                      <span>
                        <i className="fal fa-chart-simple"></i> Beginner
                      </span>
                    </div>

                    <div className="course-author">
                      <div className="author-info">
                        <img src="assets/img/course/author.png" alt="author" />
                        <a href="course.html">{course.author}</a>
                      </div>
                      <span className="offer-tag">Free</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .course-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
  }

  .slider-controls {
    display: flex;
    gap: 12px;
  }

  .slider-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 1px solid #0d6efd;
    color: #0d6efd;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .slider-btn:hover {
    background: #0d6efd;
    color: #fff;
  }
`;

export default Courses;
