
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { api, getImageUrl } from "../Services/api";
import { useState } from "react";
import "./Cart.css";

function SuccessModal({ open, onClose, children }) {
	if (!open) return null;
	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<div className="success-icon">
					<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" fill="#22C55E"/>
						<path d="M14 24L21 31L34 18" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				</div>
				<h2 className="modal-title">Order Confirmed!</h2>
				<div className="modal-body">{children}</div>
				<button className="modal-close-btn" onClick={onClose}>Close</button>
			</div>
		</div>
	);
}

function Cart() {
	const { cart, dispatch } = useCart();
	const items = cart.items;
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");
	const [showSuccess, setShowSuccess] = useState(false);

	if (items.length === 0) {
		return (
			<main className="cart-empty-page container section-padding">
				<div className="empty-cart-card">
					<img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="Empty cart" className="empty-cart-img" />
					<h2 className="empty-title">Your cart is empty</h2>
					<p className="empty-text">Looks like you haven't added anything yet.</p>
					<Link to="/products" className="shop-now-btn">Start Shopping</Link>
				</div>
			</main>
		);
	}

	const handleCheckout = async () => {
		setLoading(true);
		setMessage("");
		try {
			const orderItems = items.map(({ product, quantity }) => ({
				product: product._id,
				quantity,
			}));
			await api.createOrder({ 
				items: orderItems,
				total: subtotal
			});
			setShowSuccess(true);
			setMessage("");
			dispatch({ type: "CLEAR" });
		} catch (error) {
			setMessage(error.message || "Checkout failed.");
		} finally {
			setLoading(false);
		}
	};

	const subtotal = items.reduce((acc, item) => acc + parseFloat(item.product.price.replace('$', '')) * item.quantity, 0);

	return (
		<main className="cart-page container section-padding">
			<div className="cart-container">
				<div className="cart-header">
					<h1 className="cart-title">Shopping Bag</h1>
					<span className="cart-item-count">{items.length} items</span>
				</div>

				<div className="cart-layout">
					<div className="cart-items">
						{items.map(({ product, quantity }) => (
							<div key={product._id} className="cart-item">
								<img src={getImageUrl(product.image)} alt={product.title} className="cart-item-img" />
								<div className="cart-item-info">
									<p className="cart-item-category">{product.category}</p>
									<h3 className="cart-item-title">{product.title}</h3>
									<p className="cart-item-price">{product.price}</p>
								</div>
								<div className="cart-item-controls">
									<div className="qty-picker">
										<button className="qty-picker-btn" onClick={() => dispatch({ type: "DECREASE", id: product._id })}>-</button>
										<span className="qty-picker-value">{quantity}</span>
										<button className="qty-picker-btn" onClick={() => dispatch({ type: "INCREASE", id: product._id })}>+</button>
									</div>
									<button className="remove-item-btn" onClick={() => dispatch({ type: "REMOVE", id: product._id })} title="Remove item">
										<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M15.8333 4.16667L4.16667 15.8333M4.16667 4.16667L15.8333 15.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</button>
								</div>
							</div>
						))}
					</div>

					<div className="cart-summary">
						<h2 className="summary-title">Summary</h2>
						<div className="summary-row">
							<span>Subtotal</span>
							<span>${subtotal.toFixed(2)}</span>
						</div>
						<div className="summary-row">
							<span>Estimated Shipping</span>
							<span className="free">Free</span>
						</div>
						<div className="summary-row total">
							<span>Total</span>
							<span>${subtotal.toFixed(2)}</span>
						</div>
						
						<button className="checkout-btn" onClick={handleCheckout} disabled={loading}>
							{loading ? "Processing..." : "Checkout Now"}
						</button>
						
						{message && <p className="error-message">{message}</p>}
					</div>
				</div>
			</div>

			<SuccessModal open={showSuccess} onClose={() => setShowSuccess(false)}>
				<p>Your order has been placed successfully!</p>
				<p>You will receive an email confirmation shortly.</p>
			</SuccessModal>
		</main>
	);
}

export default Cart;
