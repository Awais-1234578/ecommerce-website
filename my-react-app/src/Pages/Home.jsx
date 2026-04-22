import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Home.css";
import heroMain from "../assets/images/pexels-cup-of-couple-6956903.jpg";
import dealBanner from "../assets/images/shirts.jpg";
import { api, getImageUrl } from "../Services/api";

function Home() {
  const [latestProducts, setLatestProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeProducts = async () => {
      try {
        const data = await api.getProducts();
        setLatestProducts(data);
      } catch (error) {
        setError(error.message || "Failed to load products.");
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchHomeProducts();
  }, []);

  return (
    <div className="landing-page">
      <section className="hero-section">
        <img src={heroMain} alt="banner" className="hero-banner" />
        <div className="hero-overlay">
          <h1>Discover Your Next Favorite Product</h1>
          <button className="hero-btn">Start Shopping</button>
        </div>
      </section>

      <section className="latest-products">
        <div className="section-heading">
          <h2>Latest Products</h2>
        </div>
        <div className="latest-product-grid">
          {loadingProducts && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {!loadingProducts && !error && latestProducts.map((product) => (
            <Link key={product._id} to={`/product/${product._id}`} className="product-tile">
              <img src={getImageUrl(product.image)} alt={product.title} className="product-tile-image" />
              <div className="product-tile-overlay">
                <span>{product.category}</span>
                <strong>{product.title}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="deal-section">
        <img src={dealBanner} alt="deal" className="deal-image" />
        <div className="deal-content">
          <h2>Up to 35% Off</h2>
        </div>
      </section>
    </div>
  );
}

export default Home;
