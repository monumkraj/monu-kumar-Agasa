// Form.jsx
import React from "react";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRulerCombined,
  FaClock,
} from "react-icons/fa";
import "./App.css";
import Robotcapch from "./Robotcapch";

function Form() {
  return (
    <div className="form-section d-flex justify-content-center align-items-center">
      <div className="row  col-12">
        <form className=" row  new-box-form justify-content-center col-8 g-4 p-4 rounded glass-form">

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaUser className="input-icon" />
              <input type="text" className="form-control" placeholder="Name" />
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaPhone className="input-icon" />
              <input type="text" className="form-control" placeholder="Phone number" />
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input type="email" className="form-control" placeholder="Email" />
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaMapMarkerAlt className="input-icon" />
              <select className="form-select">
                <option>Location of the plot</option>
                <option>City A</option>
                <option>City B</option>
              </select>
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaRulerCombined className="input-icon" />
              <input type="text" className="form-control" placeholder="Size of plot" />
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-6">
            <div className="input-with-icon">
              <FaClock className="input-icon" />
              <select className="form-select">
                <option>Estimated Project Start</option>
                <option>Q4 2025</option>
                <option>Q1 2026</option>
              </select>
            </div>
          </div>

          <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 col-12 d-flex align-items-center">
            {/* <div className="recaptcha-placeholder bg-white p-3 rounded shadow-sm w-100 text-center"> */}
            <Robotcapch/>
            </div>
          {/* </div> */}

          <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 d-flex align-items-center">
            <button className="btn btn-custom w-100 ms-5">Contact Us</button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Form;
