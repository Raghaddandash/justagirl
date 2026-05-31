import { Link } from "react-router-dom";
import AddButton from "../components/AddButton";
import hero from "../assets/hero.jpeg";
import heartCup from "../assets/heart-cup.png";
import ceramicMug from "../assets/ceramic-mug.png";
import bowMug from "../assets/bow-mug.png";
import "../styles/Home.css";

function Home() {
  const products = [
    { id: 1, name: "Heart Shaped Ceramic Cup", price: 10, image: heartCup },
    { id: 2, name: "Ceramic Mug", price: 15, image: ceramicMug },
    { id: 3, name: "Bow Mug", price: 12, image: bowMug },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <span className="badge">soft girl essentials</span>
          <h1>
            just a girl, <span className="italic">building her</span> cozy era.
          </h1>
          <p>
            Hand-picked cute &amp; aesthetic ceramics for your matcha mornings
            and slow afternoons. Delivered all over Lebanon.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn-pink">
              Shop the collection
            </Link>
            <Link to="/about" className="btn-outline">
              Our story
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="blob"></div>
          <img src={hero} alt="cozy aesthetic flatlay" />
        </div>
      </section>

      <section className="collection">
        <p className="subtitle">loved by our girlies</p>
        <h1>Our Bestsellers</h1>
      </section>

      <section className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <p>{product.name}</p>
            <p className="price">${product.price}</p>
            <AddButton product={product} />
          </div>
        ))}
      </section>

      <section className="review-section">
        <h1>Our Girlie's Reviews</h1>
        <div className="review-boxes">
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"Amazing quality, packaging was so cute!"</p>
            <h4>- Joelle</h4>
          </div>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"So aesthetic, it matches my whole room."</p>
            <h4>- Sana</h4>
          </div>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"I loved it so much, ordering again!"</p>
            <h4>- Darin</h4>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;