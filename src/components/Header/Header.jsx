
import img from "../../assets/logo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <img className="header-logo" src={img} alt="Coffee" />

        <nav className="header-nav">
          <a className="active" href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Menu</a>
          <a href="#">Review</a>
          <a href="#">Contact</a>
        </nav>

        <div className="header-actions">
          <button className="search-btn">⌕</button>
          <button className="cart-btn">🛒 2</button>
        </div>

      </div>
    </header>
  );
}

export default Header;
