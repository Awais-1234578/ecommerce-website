import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./Home.css";
import { api, getImageUrl } from "../Services/api";

const Products = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { cart, dispatch } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await api.getProducts();
                setAllProducts(data);
                setError("");
            } catch (error) {
                setError(error.message || "Failed to load products.");
                setAllProducts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);
    
    return (
        <div className="landing-page">
            <section className="latest-products">
                <div className="section-heading">
                    <h2>All Products</h2>
                </div>
                <div className="latest-product-grid">
                    {loading && <p>Loading products...</p>}
                    {error && <p style={{color: 'red'}}>{error}</p>}
                    {!loading && !error && allProducts.map((product) => {
                        const cartItem = cart.items.find((i) => i.product._id === product._id);
                        const quantity = cartItem ? cartItem.quantity : 0;
                        return (
                            <div key={product._id} className="product-tile">
                                <Link to={`/product/${product._id}`}>
                                    <img src={getImageUrl(product.image)} alt={product.title} className="product-tile-image" />
                                </Link>
                                <div className="product-tile-overlay">
                                    <span>{product.category}</span>
                                    <strong>{product.title}</strong>
                                    <span>{product.price}</span>
                                    <div className="product-actions">
                                        {quantity === 0 ? (
                                            <button className="add-to-cart-btn" onClick={() => dispatch({ type: "ADD", product })}>Add to Cart</button>
                                        ) : (
                                            <div className="quantity-controls">
                                                <button className="qty-btn" onClick={() => dispatch({ type: "DECREASE", id: product._id })}>-</button>
                                                <span className="qty-value">{quantity}</span>
                                                <button className="qty-btn" onClick={() => dispatch({ type: "INCREASE", id: product._id })}>+</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default Products;