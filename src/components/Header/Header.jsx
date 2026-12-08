import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a className="header-logo" href="#" aria-label="Coffee home">☕ <span>Coffee</span></a>
        <nav className="header-nav">
          <a className="active" href="#">Home</a>
          <a href="#products">About Us</a>
          <a href="#products">Menu</a>
          <a href="#gallery">Review</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="search-btn" aria-label="Search">⌕</button>
          <button className="cart-btn" aria-label="Shopping cart">🛒 <span>2</span></button>
        </div>
      </div>
    </header>
  );
}

export default Header;