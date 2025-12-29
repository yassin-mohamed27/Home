import React from 'react';

const About = () => {
    return (
        <section className="text-white d-flex justify-content-center align-items-center " style={{ backgroundColor: '#1abc9c' }} id='about-component'>
            <div className="container">

                {/* Title */}
                <h2 className="text-center fw-bold mb-4">
                    ABOUT COMPONENT
                </h2>

                {/* Divider */}
                <div className="d-flex align-items-center justify-content-center mb-5">
                    <div className="bg-white rounded" style={{ width: '80px', height: '4px' }}></div>
                    <i className="fas fa-star mx-3"></i>
                    <div className="bg-white rounded" style={{ width: '80px', height: '4px' }}></div>
                </div>

                {/* Content */}
                <div className="row justify-content-center">
                    <div className="col-md-5 mb-3">
                        <p>
                            Freelancer is a free bootstrap theme created by Route. The download
                            includes the complete source files including HTML, CSS, and JavaScript
                            as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>

                    <div className="col-md-5 mb-3">
                        <p>
                            Freelancer is a free bootstrap theme created by Route. The download
                            includes the complete source files including HTML, CSS, and JavaScript
                            as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                </div>

            </div>
        </section>

    );
}

export default About;
