
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../styles/Admin_product_Mod.css';

const AdminProducts = () => {
    const { token } = useContext(AuthContext);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/products');

            if (!res.ok) {
                throw new Error('Failed to load products');
            }

            const data = await res.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this product?'
        );

        if (!confirmed) return;

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Unable to delete product');
            }

            setProducts(prev => prev.filter(p => p._id !== id));
            alert('Product deleted successfully!');
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) {
        return <div className="admin-products-loading">Loading products...</div>;
    }

    return (
        <div className="admin-products-page">

            {/* Header */}
            <div className="admin-products-header">
                <div>
                    <span className="admin-products-subtitle">
                        INVENTORY MANAGEMENT
                    </span>

                    <h2>Manage Products</h2>

                    <p>
                        View, edit and manage all your store products.
                    </p>
                </div>

                <Link to="/admin/add-product" className="admin-add-product-btn">
                    + Add Product
                </Link>
            </div>

            {error && (
                <div className="admin-products-error">
                    {error}
                    <button onClick={fetchProducts}>Retry</button>
                </div>
            )}

            {/* Product count */}
            <div className="admin-products-count">
                Total Products: <strong>{products.length}</strong>
            </div>

            {/* Product Gallery */}
            {products.length === 0 ? (
                <div className="admin-empty-products">
                    <h3>No Products Found</h3>
                    <p>Add your first product to get started.</p>
                    <Link to="/admin/add-product" className="admin-add-product-btn">
                        + Add Product
                    </Link>
                </div>
            ) : (
                <div className="admin-products-grid">

                    {products.map(product => (
                        <div className="admin-product-card" key={product._id}>

                            {/* Product Image */}
                            <div className="admin-product-image">
                                <img
                                    src={
                                        product.imageUrl ||
                                        product.image ||
                                        '/placeholder.png'
                                    }
                                    alt={product.name}
                                    onError={(e) => {
                                        e.currentTarget.src = '/placeholder.png';
                                    }}
                                />
                            </div>

                            {/* Product Details */}
                            <div className="admin-product-details">

                                <h3 title={product.name}>
                                    {product.name}
                                </h3>

                                <p className="admin-product-price">
                                    ₹{Number(product.price || 0).toFixed(2)}
                                </p>

                                <div className="admin-product-info">
                                    <span>Category</span>
                                    <strong>{product.category || 'N/A'}</strong>
                                </div>

                                <div className="admin-product-info">
                                    <span>Stock</span>
                                    <strong>{product.stock ?? product.countInStock ?? 0}</strong>
                                </div>

                                {/* Edit and Delete */}
                                <div className="admin-product-actions">

                                    <Link
                                        to={`/admin/edit-product/${product._id}`}
                                        className="admin-edit-btn"
                                    >
                                        ✎ Edit
                                    </Link>

                                    <button
                                        onClick={() => handleDelete(product._id)}
                                        className="admin-delete-btn"
                                    >
                                        🗑 Delete
                                    </button>

                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
};

export default AdminProducts;
