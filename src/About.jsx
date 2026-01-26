import React from 'react';

const About = () => {
    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-white py-5 mt-5">
            <div className="col-12 col-md-10 col-lg-8">
                
                <div className="text-center mb-5">
                    <h1 className="display-5 fw-bold text-dark">
                        OUR <span className="text-warning">STORY</span>
                    </h1>
                    <div className="bg-warning mx-auto" style={{ width: '50px', height: '4px' }}></div>
                </div>

                <div className="row g-5 align-items-center">
                    <div className="col-md-5 text-center">
                        <img
                            src="./img/02.jpg"
                            alt="Foody Kitchen"
                            className="img-fluid shadow-lg"
                            style={{ 
                                width: '280px', 
                                height: '280px', 
                                objectFit: 'cover', 
                                borderRadius: '30px',
                                border: '8px solid #ffc107' 
                            }}
                        />
                    </div>

                    <div className="col-md-7">
                        <h3 className="fw-bold mb-3 text-dark">Passion for Food</h3>
                        <p className="text-secondary lh-lg mb-4">
                            Started in <span className="text-dark fw-bold">2026</span>, FOODY was born out of a simple 
                            craving for authentic, high-quality meals. We believe that food is more than 
                            just sustenance; it's an experience that brings people together.
                        </p>
                        
                        <div className="row g-3">
                            <div className="col-6">
                                <h6 className="text-warning fw-bold text-uppercase small">Our Mission</h6>
                                <p className="small text-muted">To serve joy in every plate with the freshest ingredients.</p>
                            </div>
                            <div className="col-6">
                                <h6 className="text-warning fw-bold text-uppercase small">Our Vision</h6>
                                <p className="small text-muted">To become the world's most loved food destination.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;