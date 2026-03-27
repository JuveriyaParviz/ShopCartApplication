function Header({ cartCount, totalPrice }) {
  return (
    <header className="header">
      <h1>🛍️ My Store</h1>
      <div className="cart-info">
        Cart: {cartCount} items | ${totalPrice}
      </div>
    </header>
  );
}

export default Header;