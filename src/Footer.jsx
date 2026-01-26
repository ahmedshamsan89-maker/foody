import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white mt-5">
            {/* الجزء العلوي - خط الكركمي المميز */}
            <div className="bg-warning" style={{ height: '5px' }}></div>

            <div className="container py-5">
                <div className="row g-4 align-items-center">
                    
                    {/* القسم الأول: الهوية */}
                    <div className="col-lg-4 text-center text-lg-start">
                        <h2 className="fw-bold mb-3" style={{ letterSpacing: '2px' }}>
                            FOO<span className="text-warning">DY</span>
                        </h2>
                        <p className="text-secondary small pe-lg-5">
                            Experience the true taste of quality. We bring gourmet flavors 
                            from our kitchen straight to your heart.
                        </p>
                    </div>

                    {/* القسم الثاني: روابط سريعة (بسيطة) */}
                    <div className="col-lg-4 text-center border-start border-end border-secondary border-opacity-25 d-none d-lg-block">
                        <div className="d-flex justify-content-center gap-4 mb-3">
                            <a href="#" className="text-warning fs-4"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="text-warning fs-4"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="text-warning fs-4"><i className="bi bi-twitter-x"></i></a>
                        </div>
                        <p className="text-warning fw-bold small text-uppercase mb-0">Follow Our Journey</p>
                    </div>

                    {/* القسم الثالث: التواصل */}
                    <div className="col-lg-4 text-center text-lg-end">
                        <h6 className="text-uppercase fw-bold mb-3 text-warning">Get in touch</h6>
                        <ul className="list-unstyled text-secondary small">
                            <li className="mb-2"><i className="bi bi-geo-alt-fill text-warning me-2"></i> Marib, Yemen</li>
                            <li className="mb-2"><i className="bi bi-telephone-fill text-warning me-2"></i> +967 000 000 000</li>
                            <li><i className="bi bi-envelope-fill text-warning me-2"></i> contact@foody.com</li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* الجزء السفلي - الحقوق */}
            <div className="py-4 border-top border-secondary border-opacity-10 text-center bg-black bg-opacity-25">
                <div className="container">
                    <p className="small text-secondary mb-0">
                        &copy; 2026 <span className="text-white fw-bold">FOODY</span> Restaurant. 
                        All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;