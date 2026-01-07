import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="">
      <div className="container">
        <div className="error-page">
          <div className="error-content">
            <div className="error-img">
              <img src="/assets/img/normal/error.svg" alt="404 imagee" />
            </div>
            <h2 className="error-title">
              <span className="text-theme">OooPs!</span> Page Not Found
            </h2>
            <p className="error-text">
              Oops! The page you are looking for does not exist. It might have
              been moved or deleted.
            </p>
            <Link to="/" className="th-btn">
              Back To Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
