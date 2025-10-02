import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import "bootstrap/dist/css/bootstrap.min.css";

function Playbtn() {
  const ripple = useRef(null);

  useEffect(() => {
    gsap.to(ripple.current, {
      scale: 3,
      opacity: 0,
      duration: 2,
      repeat: -1,
      ease: "power3.out",
      transformOrigin: "50% 50%",
    });
  }, []);

  return (
    <div className="position-fixed top-50 start-50 translate-middle">
      <button className="btn btn-set btn-danger rounded-circle position-relative btn-lg">
        {/* Ripple */}
        <span
          ref={ripple}
          className="position-absolute rounded-circle border border-4"
          style={{
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            borderColor: "white", // change ripple color here
          }}
        ></span>
        {/* Play Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          fill="red"
          viewBox="0 0 16 16"
        >
          <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393"/>
        </svg>
      </button>
    </div>
  );
}

export default Playbtn;
