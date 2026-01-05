// import React from "react";

// const ScrollTop = () => {
//   return (
//     <div class="scroll-top">
//       <svg
//         class="progress-circle svg-content"
//         width="100%"
//         height="100%"
//         viewBox="-1 -1 102 102"
//       >
//         <path
//           d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
//           style="
//             transition: stroke-dashoffset 10ms linear 0s;
//             stroke-dasharray: 307.919, 307.919;
//             stroke-dashoffset: 307.919;
//           "
//         ></path>
//       </svg>
//     </div>
//   );
// };

// export default ScrollTop;

import { useEffect, useRef } from "react";
import styled from "styled-components";

const ScrollTop = () => {
  const scrollRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const scrollBtn = scrollRef.current;

    const pathLength = path.getTotalLength();

    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = pathLength;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = pathLength - (scrollTop * pathLength) / docHeight;
      path.style.strokeDashoffset = progress;

      if (scrollTop > 50) {
        scrollBtn.classList.add("show");
      } else {
        scrollBtn.classList.remove("show");
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress);

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Wrapper>
      <div className="scroll-top" ref={scrollRef} onClick={scrollToTop}>
        <svg
          className="progress-circle svg-content"
          width="100%"
          height="100%"
          viewBox="-1 -1 102 102"
        >
          <path ref={pathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .scroll-top {
    position: fixed;
    right: 30px;
    bottom: 30px;
    height: 50px;
    width: 50px;
    cursor: pointer;
    border-radius: 50%;
    z-index: 10000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(45px);
    transition: all 300ms linear;
  }

  .scroll-top.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .scroll-top::after {
    content: "↑";
    position: absolute;
    inset: 0;
    text-align: center;
    line-height: 50px;
    font-size: 20px;
    color: var(--theme-color);
    border: 2px solid var(--theme-color);
    border-radius: 50%;
    z-index: 1;
  }

  .scroll-top svg {
    background: #fff;
    border-radius: 50%;
  }

  .scroll-top path {
    fill: none;
    stroke: var(--theme-color);
    stroke-width: 6;
    transition: stroke-dashoffset 200ms linear;
  }
`;

export default ScrollTop;
