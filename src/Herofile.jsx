import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Playbtn from "./Playbtn";
import "./App.css";

const slides = [
  {
    image: "https://www.agasaresidences.com/_next/static/media/home1.a63c6b3b.png",
    heading: "Innovative Residential Solutions",
    subheading: "Designing Homes for Modern Lifestyles",
  },
  {
    image: "https://www.agasaresidences.com/_next/static/media/home4.61fa2f50.png",
    heading: "Cutting-Edge Commercial Spaces",
    subheading: "Creating Workplaces that Inspire",
  },
  {
    image: "https://www.agasaresidences.com/_next/static/media/home2.5ad34b98.png",
    heading: "Renovation & Transformation",
    subheading: "Breathing New Life into Old Spaces",
  },
  {
    image: "https://www.agasaresidences.com/_next/static/media/home3.152edb63.png",
    heading: "Sustainable & Smart Buildings",
    subheading: "Designing for a Greener Future",
  },
];
// ############################################
function Herofile() {
  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(1);
  const animImgRef = useRef(null);
  const animTextRef = useRef(null);

  const slideAnimation = (nextIndex) => {
    if (animImgRef.current && animTextRef.current) {
      const leftBox = document.querySelector(".first-box img");
      const rightBox = document.querySelector(".second-box img");

      const leftRect = leftBox.getBoundingClientRect();
      const rightRect = rightBox.getBoundingClientRect();

      // Animate image from left box to right box smoothly
      const tempImg = leftBox.cloneNode(true);
      tempImg.style.position = "fixed";
      tempImg.style.left = `${leftRect.left}px`;
      tempImg.style.top = `${leftRect.top}px`;
      tempImg.style.width = `${leftRect.width}px`;
      tempImg.style.height = `${leftRect.height}px`;
      tempImg.style.zIndex = 9999;
      tempImg.style.pointerEvents = "none";
      document.body.appendChild(tempImg);

      gsap.to(tempImg, {
        left: rightRect.left,
        top: rightRect.top,
        width: rightRect.width,
        height: rightRect.height,
        duration: 2,
        ease: "power3.inOut",
        onComplete: () => {
          document.body.removeChild(tempImg);
          setLeftIndex(nextIndex);
          setRightIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        },
      });

      const boxRect = rightBox.getBoundingClientRect();
      gsap.fromTo(
        animImgRef.current,
        {
          x: boxRect.left,
          y: boxRect.top,
          width: boxRect.width,
          height: boxRect.height,
          opacity: 1,
        },
        {
          x: 0,
          y: 0,
          width: window.innerWidth,
          height: window.innerHeight,
          duration: 2,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(animImgRef.current, { opacity: 0 });
            gsap.set(animTextRef.current, { opacity: 0 });
          },
        }
      );

      gsap.fromTo(
        animTextRef.current,
        {
          x: boxRect.left,
          y: boxRect.top,
          opacity: 0,
        },
        {
          x: window.innerWidth * 0.1,
          y: window.innerHeight * 0.1,
          opacity: 1,
          duration: 2,
          ease: "power3.inOut",
        }
      );
    }
  };

  useEffect(() => {
    const interval = setInterval(() => slideAnimation(rightIndex), 4000);
    return () => clearInterval(interval);
  }, [rightIndex]);

  const handleLeftClick = () => slideAnimation(leftIndex);
  const handleRightClick = () => slideAnimation(rightIndex);

  return (
    <div className="carousel-wrapper">
      <div className="button-container d-flex  position-absolute btn-new">
        <button onClick={handleLeftClick} className="nav-btn-first prev mx-2">
          &#10094;
        </button>
        <button onClick={handleRightClick} className="nav-btn-first next mx-2">
          &#10095;
        </button>
      </div>
      {/* Right Box */}
      <div className="carousel-box second-box">
        <img src={slides[rightIndex].image} alt="Right Box" />
      </div>

      <div className="anim-wrapper">
        <img
          src={slides[rightIndex].image}
          alt="Animate Slide"
          className="anim-image"
          ref={animImgRef}
        />
        <div className="anim-text new-text text-wrap" ref={animTextRef}>
          <h1>{slides[rightIndex].heading}</h1>
          <p>{slides[rightIndex].subheading}</p>
        </div>
      </div>

      {/* Left Box */}
      <div className="carousel-box first-box">
        <img src={slides[leftIndex].image} alt="Left Box" />
      </div>
    </div>
  );
}

export default Herofile;
