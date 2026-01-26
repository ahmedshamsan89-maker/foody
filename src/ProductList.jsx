import products from "./data";

const Product = (props) => {
  const { product } = props;
  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={product.img}
          className="card-img-top"
          alt={product.name}
          style={{ height: "220px", objectFit: "cover" }}
        />
        <div className="card-body text-center">
          <h5 className="card-title fw-bold">{product.name}</h5>
          <p className="card-text text-success fs-5">{product.price}</p>

          <button className="btn btn-success w-100 py-2 fw-bold">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductList = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-5 fw-bold text-dark">Our Delicious Menu</h2>
      
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;