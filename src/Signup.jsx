import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Password:", password);
    };

    const inputStyle = "form-control border-0 border-bottom rounded-0 shadow-none px-0 custom-input";

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-white py-5 mt-5">
            <style>{`
                .custom-input:focus { border-bottom: 2px solid #ffc107 !important; transition: all 0.3s ease; }
                .btn-dark:hover { background-color: #333; transform: translateY(-2px); transition: all 0.3s; }
            `}</style>
            
            <div className="col-12 col-md-8 col-lg-4 p-4 shadow-sm rounded-4 border">
                <div className="text-center mb-5">
                    <h1 className="fw-light text-dark text-uppercase" style={{ letterSpacing: '2px' }}>Join <span className="text-warning fw-bold">Foody</span></h1>
                    <hr className="mx-auto bg-warning" style={{ width: '50px', height: '3px', opacity: '1' }} />
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input 
                            type="text" 
                            className={inputStyle} 
                            placeholder="Full Name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)} 
                            style={{ borderBottom: '1px solid #dee2e6' }} 
                            required 
                        />
                    </div>

                    <div className="mb-4">
                        <input 
                            type="email" 
                            className={inputStyle} 
                            placeholder="Email Address" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                            style={{ borderBottom: '1px solid #dee2e6' }} 
                            required 
                        />
                    </div>

                    <div className="mb-5 position-relative">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            className={inputStyle} 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                            style={{ borderBottom: '1px solid #dee2e6' }} 
                            required 
                        />
                        <span 
                            className="position-absolute end-0 top-0 mt-2 text-muted" 
                            style={{ cursor: 'pointer' }}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
                        </span>
                    </div>

                    <div className="text-center">
                        <button type="submit" className="btn btn-dark rounded-pill px-5 py-2 fw-bold text-uppercase w-100 shadow-sm">
                            Create Account
                        </button>
                    </div>
                </form>

                <div className="mt-4 text-center">
                    <small className="text-muted">
                        Already have an account? <Link to="/login" className="text-warning fw-bold text-decoration-none border-bottom border-warning">Login here</Link>
                    </small>
                </div>
            </div>
        </div>
    );
};

export default Signup;