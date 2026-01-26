import React from 'react';

const ContactUs = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
    };

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-white py-5 mt-5">
            <div className="col-12 col-md-10 col-lg-9">
                
                <div className="text-center mb-5">
                    <h1 className="fw-light text-dark text-uppercase" style={{ letterSpacing: '3px' }}>
                        Contact <span className="text-warning fw-bold">Us</span>
                    </h1>
                    <hr className="mx-auto bg-warning" style={{ width: '60px', height: '4px', opacity: '1' }} />
                </div>

                <div className="row g-5 shadow-lg rounded-4 overflow-hidden bg-white border">
                    {/* معلومات التواصل - الجانب الأسود */}
                    <div className="col-lg-4 bg-dark text-white p-5">
                        <h4 className="fw-bold mb-4 text-warning">Information</h4>
                        <div className="d-flex flex-column gap-4">
                            <div className="d-flex align-items-center gap-3">
                                <i className="bi bi-geo-alt fs-4 text-warning"></i>
                                <span>Main Street, Marib, Yemen</span>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <i className="bi bi-envelope fs-4 text-warning"></i>
                                <span>hello@foody.com</span>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <i className="bi bi-telephone fs-4 text-warning"></i>
                                <span>+967 000 000 000</span>
                            </div>
                        </div>

                        <div className="mt-5 pt-5 text-center">
                            <h6 className="text-uppercase small fw-bold text-secondary mb-3">Follow Us</h6>
                            <div className="d-flex justify-content-center gap-3">
                                <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
                                <a href="#" className="text-white fs-5"><i className="bi bi-instagram"></i></a>
                                <a href="#" className="text-white fs-5"><i className="bi bi-twitter-x"></i></a>
                            </div>
                        </div>
                    </div>

                    {/* نموذج المراسلة - الجانب الأبيض */}
                    <div className="col-lg-8 p-5">
                        <form onSubmit={handleSubmit}>
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-uppercase text-muted">Full Name</label>
                                    <input type="text" className="form-control border-0 border-bottom rounded-0 shadow-none px-0" placeholder="John Doe" required style={{ borderBottom: '1px solid #dee2e6' }} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small fw-bold text-uppercase text-muted">Email Address</label>
                                    <input type="email" className="form-control border-0 border-bottom rounded-0 shadow-none px-0" placeholder="example@mail.com" required style={{ borderBottom: '1px solid #dee2e6' }} />
                                </div>
                                <div className="col-12 mt-4">
                                    <label className="form-label small fw-bold text-uppercase text-muted">Your Message</label>
                                    <textarea className="form-control border-0 border-bottom rounded-0 shadow-none px-0" rows="3" placeholder="How can we help you?" required style={{ borderBottom: '1px solid #dee2e6' }}></textarea>
                                </div>
                                <div className="col-12 text-end mt-5">
                                    <button type="submit" className="btn btn-warning rounded-pill px-5 py-2 fw-bold text-uppercase shadow-sm">
                                        Send Message
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ContactUs;