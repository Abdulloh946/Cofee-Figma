import "./Products.css";
import beans1 from "../../assets/coffee-beans-1.webp";
import cup1 from "../../assets/coffee-cup-1.webp";
import beans2 from "../../assets/coffee-beans-2.webp";

const products = [
  { image: beans1, price: "$5.99", name: "Brazilian coffee beans" },
  { image: cup1, price: "$4.99", name: "Vietnam coffee" },
  { image: beans2, price: "$3.99", name: "Indonesian coffee beans" },
];

function Products() {
  return (
    <section className="products" id="products">
      <div className="products-top">
        <div>
          <h2>That is Our Best Offer</h2>
          <p>Discover the rich flavor of our carefully selected coffee.</p>
        </div>
        <div className="products-arrows">
          <button aria-label="Previous">‹</button>
          <button aria-label="Next">›</button>
        </div>
      </div>
      <div className="products-list">
        {products.map((product) => (
          <article className="product" key={product.name}>
            <img src={product.image} alt={product.name} />
            <h4>{product.price}</h4>
            <h3>{product.name}</h3>
            <p>Coffee made with care for a smooth and memorable taste.</p>
            <div className="product-bottom">
              <button type="button">−　1　+</button>
              <button type="button">Get Delivery</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;