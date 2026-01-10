import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const galleryItems = [
  {
    id: 1,
    img: "/assets/img/gallery/gallery_1_1.jpg",
    tag: "Aim Coaching Center",
    title: "Digital Marketing",
  },
  {
    id: 2,
    img: "/assets/img/gallery/gallery_1_2.jpg",
    tag: "Aim Coaching Center",
    title: "Web Development",
  },
  {
    id: 3,
    img: "/assets/img/gallery/gallery_1_3.jpg",
    tag: "Aim Coaching Center",
    title: "Product Marketing",
  },
  {
    id: 4,
    img: "/assets/img/gallery/gallery_1_4.jpg",
    tag: "Aim Coaching Center",
    title: "Data Analysis",
  },
  {
    id: 5,
    img: "/assets/img/gallery/gallery_1_5.jpg",
    tag: "Aim Coaching Center",
    title: "Brand Growth All",
  },
  {
    id: 6,
    img: "/assets/img/gallery/gallery_1_6.jpg",
    tag: "Aim Coaching Center",
    title: "Content Writing",
  },
  {
    id: 7,
    img: "/assets/img/gallery/gallery_1_7.jpg",
    tag: "Aim Coaching Center",
    title: "UI/UX Design",
  },
  {
    id: 8,
    img: "/assets/img/gallery/gallery_1_8.jpg",
    tag: "Aim Coaching Center",
    title: "JavaScript",
  },
  {
    id: 9,
    img: "/assets/img/gallery/gallery_1_9.jpg",
    tag: "Aim Coaching Center",
    title: "Wordpress Programing",
  },
  {
    id: 10,
    img: "/assets/img/gallery/gallery_1_1.jpg",
    tag: "Aim Coaching Center",
    title: "Digital Marketing",
  },
  {
    id: 11,
    img: "/assets/img/gallery/gallery_1_2.jpg",
    tag: "Aim Coaching Center",
    title: "Web Development",
  },
  {
    id: 12,
    img: "/assets/img/gallery/gallery_1_3.jpg",
    tag: "Aim Coaching Center",
    title: "Product Marketing",
  },
  {
    id: 13,
    img: "/assets/img/gallery/gallery_1_4.jpg",
    tag: "Aim Coaching Center",
    title: "Data Analysis",
  },
  {
    id: 14,
    img: "/assets/img/gallery/gallery_1_5.jpg",
    tag: "Aim Coaching Center",
    title: "Brand Growth All",
  },
  {
    id: 15,
    img: "/assets/img/gallery/gallery_1_6.jpg",
    tag: "Aim Coaching Center",
    title: "Big Data Science",
  },
];

const Gallery = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const showPrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const showNext = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  return (
    <Wrapper>
      {/* Breadcumb Section */}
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

        <div className="container">
          <div className="breadcumb-content text-center">
            <h1 className="breadcumb-title">Our Gallery</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Gallery</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="space">
        <div className="container">
          <div className="row gy-4 masonary-active">
            {galleryItems.map((item, index) => (
              <div key={index} className="col-md-6 col-xxl-auto filter-item">
                <div className="gallery-card">
                  <div className="gallery-img">
                    <img src={item.img} alt="gallery" />
                    <button
                      className="gallery-btn popup-image"
                      onClick={() => openModal(index)}
                    >
                      <i className="fas fa-eye"></i>
                    </button>
                  </div>
                  <div className="gallery-content">
                    <span className="gallery-tag">{item.tag}</span>
                    {/* <h2 className="gallery-title">{item.title}</h2> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="custom-lightbox">
            <span className="close-btn" onClick={closeModal}>
              &times;
            </span>
            <button className="prev-btn" onClick={showPrev}>
              &#10094;
            </button>
            <img
              src={galleryItems[currentIndex].img}
              alt={galleryItems[currentIndex].title}
              className="lightbox-img"
            />
            <button className="next-btn" onClick={showNext}>
              &#10095;
            </button>
          </div>
        )}
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .custom-lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }

  .lightbox-img {
    max-width: 90%;
    max-height: 90%;
    border-radius: 8px;
  }

  .close-btn {
    position: absolute;
    top: 30px;
    right: 40px;
    font-size: 40px;
    color: white;
    cursor: pointer;
  }

  .prev-btn,
  .next-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    color: white;
    font-size: 40px;
    background: none;
    border: none;
    cursor: pointer;
  }

  .prev-btn {
    left: 30px;
  }

  .next-btn {
    right: 30px;
  }
`;

export default Gallery;
