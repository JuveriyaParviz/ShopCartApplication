function Cart({ cart, onRemoveFromCart, totalPrice }) {
  if (cart.length === 0) {
    return (
      <div className="cart-sidebar">
        <h2>Your Cart</h2>
        <p>Cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart-sidebar">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div key={item.cartId} className="cart-item">
          <span>{item.title.substring(0, 20)}</span>
          <span>${item.price}</span>
          <button onClick={() => onRemoveFromCart(item.cartId)}>❌</button>
        </div>
      ))}
      <h3>Total: ${totalPrice}</h3>
      <button className="checkout">Proceed to Checkout</button>
    </div>
  );
}

export default Cart;