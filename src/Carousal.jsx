const Carousal = () => {
    return (
        <>
             {/* 2. Food Carousel Section */}
      <div style={{ marginTop: '56px' }}>
        <div id="carouselExampleControlsNoTouching" className="carousel slide" data-bs-touch="false" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/img/01.jpg" className="d-block w-100" alt="Special Dish 1" style={{ height: '500px', objectFit: 'cover' }} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                <h2>Fresh Ingredients</h2>
                <p>Taste the best quality food in town.</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/img/02.jpg" className="d-block w-100" alt="Special Dish 2" style={{ height: '500px', objectFit: 'cover' }} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                <h2>Fast Delivery</h2>
                <p>Hot meals delivered straight to your door.</p>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/img/03.jpg" className="d-block w-100" alt="Special Dish 3" style={{ height: '500px', objectFit: 'cover' }} />
            </div>
            <div className="carousel-item">
              <img src="/img/04.jpg" className="d-block w-100" alt="Special Dish 4" style={{ height: '500px', objectFit: 'cover' }} />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

    
      <div className="container mt-5 text-center">
        <h1 className="fw-bold">Welcome to Foody</h1>
        <p className="text-muted">Serving happiness since 2026</p>
      </div>
        </>
    )
}

export default Carousal;