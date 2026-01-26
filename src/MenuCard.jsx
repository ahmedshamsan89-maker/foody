import React from 'react';


const MenuCard = ({ item }) => {
    return (
        <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm overflow-hidden transition-all" style={{ borderRadius: '20px' }}>
                <div className="position-relative">
                    <img 
                        src={item.img} 
                        className="card-img-top" 
                        alt={item.name} 
                        style={{ height: '220px', objectFit: 'cover' }}
                    />
                    <span className="position-absolute top-0 end-0 bg-warning text-dark fw-bold m-3 px-3 py-1 rounded-pill shadow-sm">
                        ${item.price}
                    </span>
                </div>
                <div className="card-body p-4 text-center">
                    <small className="text-warning fw-bold text-uppercase" style={{ fontSize: '0.7rem' }}>
                        {item.category}
                    </small>
                    <h5 className="card-title fw-bold text-dark mt-1">{item.name}</h5>
                    <p className="card-text text-muted small">Made with the finest ingredients and special spices.</p>
                    <button className="btn btn-dark rounded-pill px-4 py-2 mt-2 fw-bold w-100 shadow-sm">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MenuCard;