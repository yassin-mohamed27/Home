import React, { useState } from 'react';

import img1 from "../imge/poert1.png";
import img2 from "../imge/port2.png";
import img3 from "../imge/port3.png";

const images = [
  { id: 1, src: img1 },
  { id: 2, src: img2 },
  { id: 3, src: img3 },
  { id: 4, src: img1 },
  { id: 5, src: img2 },
  { id: 6, src: img3 },
];

const Portfolio = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="text-center my-5">
        <h2 className="text-uppercase fw-bold">portfolio component</h2>

        <div className="d-flex align-items-center justify-content-center mb-5">
          <div className="bg-dark rounded" style={{ width: '80px', height: '4px' }}></div>
          <i className="fas fa-star mx-3"></i>
          <div className="bg-dark rounded" style={{ width: '80px', height: '4px' }}></div>
        </div>

        <div className="container">
          <div className="row g-4 justify-content-center">
            {images.map((item) => (
              <div key={item.id} className="col-md-4 d-flex justify-content-center">
                <div
                  className="position-relative overflow-hidden rounded"
                  style={{ cursor: 'pointer', width: '400px' }}
                  onClick={() => setSelected(item.src)}
                >
                  <img src={item.src} alt="portfolio" className="img-fluid" />

                  <div className="overlay d-flex justify-content-center align-items-center">
                    <span className="text-white" style={{ fontSize: '100px' }}>+</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Image */}
      {selected && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 9999 }}
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            alt="selected"
            className="img-fluid rounded"
            style={{ maxWidth: '600px' }}
          />
        </div>
      )}
    </>
  );
};

export default Portfolio;
