import products from "../products";

function Products({ addToCart }) {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Products</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              textAlign: "center",
            }}
          >
<img
  src={product.image}
  alt={product.name}
  style={{
    width: "180px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
  }}
/>
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;