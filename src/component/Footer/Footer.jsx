import React from 'react';

export default function Footer() {
  return (
    <footer className="text-center text-lg-start  text-white p-5 " style={{ background:'#2C3E50'}}>
      <div className="container p-4">
        <div className="row">
          {/* Location */}
          <div className="col-lg-4 col-md-6 mb-4 mb-md-2 ">
            <h5 className="text-uppercase">Location</h5>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="col-lg-4 col-md-6 mb-4 mb-md-0 text-center">
            <h5 className="text-uppercase mb-4">Around the Web</h5>
            <a href="#" className="btn btn-outline-light btn-floating m-1   rounded-circle  " role="button">
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a href="#" className="btn btn-outline-light btn-floating m-1 rounded-circle" role="button">
              <i className="fa-brands fa-twitter" />
            </a>
            <a href="#" className="btn btn-outline-light btn-floating m-1 rounded-circle" role="button">
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a href="#" className="btn btn-outline-light btn-floating m-1 rounded-circle" role="button">
              <i className="fa-solid fa-globe" />
            </a>
          </div>
          <div className="col-lg-4 col-md-12 mb-4 mb-md-0 text-center text-md-start">
            <h5 className="text-uppercase mb-4">About Freelancer</h5>
            <p className=' text-center'>
              Freelance is a free to use, licensed Bootstrap theme created by Route
            </p>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div className="text-center p-3" style={{ backgroundColor: '#2C3E50' }}>
        Copyright © Your Website 2021
      </div>
    </footer>
  );
}

