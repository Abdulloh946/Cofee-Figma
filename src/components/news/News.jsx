import "./News.css";
import img1 from "../../assets/news-coffee-1.webp";
import img2 from "../../assets/news-coffee-2.webp";
import img3 from "../../assets/news-coffee-3.webp";

const newsItems = [img1, img2, img3];

function News() {
  return (
    <section className="news">
      <h2>Update News</h2>
      <p className="news-description">
        A cup of brewed coffee represents a contribution of up to 1.8 grams of
        fiber of the recommended.
      </p>
      <div className="news-list">
        {newsItems.map((image, index) => (
          <article className="news-card" key={image}>
            <img src={image} alt={`Coffee news ${index + 1}`} />
            <div className="news-content">
              <h3>Coffee beans</h3>
              <p>
                These advertising mottos are targeted to the 56% of coffee
                drinking consumers.
              </p>
              <a href="#news">Learn More ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default News;