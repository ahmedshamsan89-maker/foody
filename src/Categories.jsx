import React from 'react';

const Categories = () => {
  const categories = [
    { id: 1, name: "Pizza", img: "/img/01.jpg", description: "Delicious and cheesy pizzas for all tastes." },
    { id: 2, name: "Burgers", img: "/img/02.jpg", description: "Juicy burgers with various toppings." },
    { id: 3, name: "Desserts", img: "/img/03.jpg", description: "Sweet treats to satisfy your cravings." },
    { id: 4, name: "Pasta", img: "/img/04.jpg", description: "Authentic pasta dishes with rich sauces." },
    { id: 5, name: "Drinks", img: "/img/01.jpg", description: "Refreshing beverages to complement your meal." },
  ];

  return (
    <div className="container-fluid min-vh-100 py-5 mt-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-light text-dark">Our <span className="text-warning fw-bold">Categories</span></h1>
          <hr className="mx-auto bg-warning" style={{ width: '60px', height: '3px', opacity: '1' }} />
        </div>

        <div className="row g-4 justify-content-center">
          {categories.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4 col-xl-2.4" style={{ minWidth: '220px' }}>
              <div className="card h-100 border-0 shadow-sm transition-hover" style={{ borderRadius: '20px' }}>
                <div className="p-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-circle border border-3 border-warning shadow-sm mx-auto"
                    style={{ width: "120px", height: "120px", objectFit: "cover", display: 'block' }}
                  />
                </div>
                <div className="card-body text-center pt-0">
                  <h5 className="fw-bold text-dark mb-2">{item.name}</h5>
                  <p className="small text-muted mb-0" style={{ fontSize: '0.8rem' }}>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;