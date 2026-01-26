import React from 'react';
import { Link } from 'react-router-dom';

const Navpar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow py-3">
            <div className="container">
                <Link className="navbar-brand fw-bold fs-3" to="/" style={{ letterSpacing: '2px' }}>
                    FOO<span className="text-warning">DY</span>
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4 text-center">
                        <li className="nav-item">
                            <Link className="nav-link text-uppercase small fw-semibold" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-uppercase small fw-semibold" to="/categories">Categories</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-uppercase small fw-semibold" to="/menu">Menu</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-uppercase small fw-semibold" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-uppercase small fw-semibold" to="/contactus">Contact</Link>
                        </li>
                    </ul>

                    <div className="d-flex justify-content-center">
                         <Link to="/signup" className="btn btn-warning rounded-pill px-4 fw-bold shadow-sm">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navpar;