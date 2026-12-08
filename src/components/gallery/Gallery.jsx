import "./Gallery.css";
import img1 from "../../assets/coffee-cup-2.webp";
import img2 from "../../assets/coffee-cup-3.webp";
import img3 from "../../assets/coffee-cup-4.webp";
import img4 from "../../assets/coffee-cup-5.webp";
import img5 from "../../assets/coffee-cup-6.webp";
import img6 from "../../assets/coffee-beans-3.webp";

const images = [img1, img2, img3, img4, img5, img6];

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-title">
        <h2>Our Gallery</h2>
        <p>Take a look at our coffee moments, fresh beans, and favorite cups.</p>
      </div>
      <div className="gallery-images">
        {images.map((image, index) => (
          <img src={image} alt={`Coffee gallery ${index + 1}`} key={image} />
        ))}
      </div>
      <button className="gallery-button" type="button">LOAD MORE</button>
    </section>
  );
}

export default Gallery;