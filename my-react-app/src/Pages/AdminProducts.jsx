import { useEffect, useState, useCallback } from "react";
import { api, getImageUrl } from "../Services/api";
import { useNavigate } from "react-router-dom";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");
    if (!token || role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openModal = (product = null) => {
    if (product) {
      setEditId(product._id);
      setTitle(product.title);
      setCategory(product.category);
      setPrice(product.price);
      setDescription(product.description);
      setImage(null); 
    } else {
      setEditId(null);
      setTitle("");
      setCategory("");
      setPrice("");
      setDescription("");
      setImage(null);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("description", description);
    
    if (image) {
      formData.append("image", image);
    }

    try {
      if (editId) {
        await api.updateProduct(editId, formData);
        setMessage("Product updated successfully!");
      } else {
        await api.createProduct(formData);
        setMessage("Product created successfully!");
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.deleteProduct(id);
      setMessage("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2 className="admin-title">Admin Dashboard</h2>
        <button className="add-btn" onClick={() => openModal()}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 4.16667V15.8333M4.16667 10H15.8333" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Add Product
        </button>
      </div>

      {message && <p className={`auth-message ${message.includes("success") ? "success" : "error"}`}>{message}</p>}
      
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td><img src={getImageUrl(p.image)} alt="" className="admin-prod-img" /></td>
                <td><strong>{p.title}</strong></td>
                <td>{p.category}</td>
                <td>${p.price}</td>
                <td>
                  <div className="admin-actions">
                    <button className="edit-btn" onClick={() => openModal(p)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(p._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <h3>{editId ? "Edit" : "Add New"} Product</h3>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Product Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Premium Cotton Tee" required />
              </div>
              <div className="form-group">
                <label>Image Upload</label>
                <input type="file" onChange={e => setImage(e.target.files[0])} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g. Clothing" required />
              </div>
              <div className="form-group">
                <label>Price ($)</label>
                <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Enter product details..." rows="4" required />
              </div>
              
              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
                <button type="submit" className="save-btn" disabled={loading}>
                  {loading ? "Saving..." : (editId ? "Update Product" : "Create Product")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;