import Header from "./components/header/Header";
import Products from "./components/products/Products";
import Gallery from "./components/gallery/Gallery";
import Contact from "./components/contact/Contact";
import News from "./components/news/News";

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Welcome to our coffee shop</p>
            <h1>Enjoy your coffee<br />and make your day</h1>
            <p>Fresh coffee, beautiful moments, and a taste you will remember.</p>
            <a className="primary-button" href="#products">Explore Coffee</a>
          </div>
        </section>
        <Products />
        <Gallery />
        <Contact />
        <News />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>☕ Coffee</strong>
            <p>Creating a catchy tagline coffee shop business growth.</p>
            <small>☎ +8801742-527137</small>
          </div>
          <div>
            <strong>CATEGORIES</strong>
            <p>Ashley Zekeres Art</p>
            <p>Merchandise</p>
            <p>Gift Certificates</p>
          </div>
          <div>
            <strong>INFORMATION</strong>
            <p>Coffee Beans</p>
            <p>Contact Us</p>
            <p>Blog</p>
          </div>
          <div>
            <strong>FOLLOW US</strong>
            <p>𝕏　f　◎　in</p>
          </div>
        </div>
        <div className="copyright">Copyright © 2026 Coffee. All rights reserved.</div>
      </footer>
    </>
  );
}

export default App;