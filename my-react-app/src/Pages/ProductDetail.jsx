import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../Services/api";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { cart, dispatch } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await api.getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!product) return <div>Product not found</div>;

    const cartItem = cart.items.find((i) => i.product._id === product._id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return (
        <div className="product-detail-page container section-padding">
            <div className="product-detail-card">
                <div className="product-image-container">
                    <img src={product.image} alt={product.title} className="product-detail-image" />
                </div>
                <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h1 className="product-title">{product.title}</h1>
                    <p className="product-price">${product.price}</p>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-actions">
                        {quantity === 0 ? (
                            <button className="add-to-cart-btn" onClick={() => dispatch({ type: "ADD", product })}>
                                Add to Cart
                            </button>
                        ) : (
                            <div className="quantity-controls">
                                <button className="qty-btn" onClick={() => dispatch({ type: "DECREASE", id: product._id })}>-</button>
                                <span className="qty-value">{quantity}</span>
                                <button className="qty-btn" onClick={() => dispatch({ type: "INCREASE", id: product._id })}>+</button>
                            </div>
                        )}
                    </div>
                    
                    <Link to="/products" className="back-link">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.8333 10H4.16667M4.16667 10L10 15.8333M4.16667 10L10 4.16667" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Back to Products
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;