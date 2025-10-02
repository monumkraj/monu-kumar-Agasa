import React from "react";

function Textbox() {
  return (
    <div className="container my-5">
      <div id="carouselExample" className="carousel slide text-bold text-white" data-bs-ride="carousel">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "300px" }}>
              <h3>Innovative Residential Solutions</h3>
              <p>Designing Homes for Modern Lifestyles</p>
            </div>
          </div>

          <div className="carousel-item">
            <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "300px" }}>
              <h3>Cutting-Edge Commercial Spaces</h3>
              <p>Creating Workplaces that Inspire</p>
            </div>
          </div>

          <div className="carousel-item">
            <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "300px" }}>
              <h3>Renovation & Transformation</h3>
              <p>Breathing New Life into Old Spaces</p>
            </div>
          </div>

          <div className="carousel-item">
            <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "300px" }}>
              <h3>Sustainable & Smart Buildings</h3>
              <p>Designing for a Greener Future</p>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

export default Textbox;
