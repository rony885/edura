import React from "react";

const Loader = () => {
  return (
    <div className="preloader">
      <button className="th-btn style3 preloaderCls">Cancel Preloader</button>
      <div className="preloader-inner">
        <span className="loader"></span>
      </div>
    </div>
  );
};

export default Loader;
