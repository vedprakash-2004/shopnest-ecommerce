function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Your Cart</h1>
      {cartItems.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ccc",
            padding: "10px 0",
          }}
        >
          <p>{item.name}</p>
          <p>₹{item.price}</p>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}
      <h3 style={{ marginTop: "20px" }}>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;