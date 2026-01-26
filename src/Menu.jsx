import React from 'react';
import MenuCard from './MenuCard';

const Menu = () => {
    const menuItems = [
        { id: 1, name: "Margherita Pizza", price: "12.00", category: "Pizza", img: "/img/01.jpg" },
        { id: 2, name: "Double Beef Burger", price: "15.50", category: "Burgers", img: "/img/02.jpg" },
        { id: 3, name: "Pasta Carbonara", price: "14.00", category: "Pasta", img: "/img/04.jpg" },
        { id: 4, name: "Chocolate Lava Cake", price: "8.00", category: "Desserts", img: "/img/03.jpg" },
        { id: 5, name: "Fresh Orange Juice", price: "5.00", category: "Drinks", img: "/img/01.jpg" },
        { id: 6, name: "Crispy Chicken Burger", price: "13.00", category: "Burgers", img: "/img/02.jpg" },
    ];

    return (
          <div className="container-fluid min-vh-100 py-5 mt-5 bg-white">
            <div className="container">
                <div className="text-center mb-5">
                    <h1 className="fw-light text-dark">Our <span className="text-warning fw-bold">Menu</span></h1>
                    <hr className="mx-auto bg-warning" style={{ width: '60px', height: '3px', opacity: '1' }} />
                    <p className="text-muted">Choose from our selected delicious meals</p>
                </div>

                <div className="row g-4">
                    {menuItems.map((item) => (
                      
                        <MenuCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Menu;