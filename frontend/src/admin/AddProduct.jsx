
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/AdProduct.css';

const AddProduct = () => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '', description: '', price: '', category: '', stock: ''
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!user || user.role !== 'admin') {
        navigate('/');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) return alert('Please select an image');

        setLoading(true);
        const data = new FormData();

        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('category', formData.category);
        data.append('stock', formData.stock);
        data.append('image', image);

        try {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
                body: data
            });

            const responseData = await res.json();

            if (res.ok) {
                alert('Product created successfully with Cloudinary Image URL!');
                navigate('/shop');
            } else {
                alert(responseData.message || 'Error creating product');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product-page">

            <div className="add-product-container">

                {/* PAGE HEADER */}
                <div className="add-product-header">

                    <div className="add-product-heading-icon">
                        📦
                    </div>

                    <div>
                        <span className="add-product-eyebrow">
                            PRODUCT MANAGEMENT
                        </span>

                        <h1>Add New Product</h1>

                        <p>
                            Add a new product to your NetMart store.
                        </p>
                    </div>

                </div>

                {/* FORM CARD */}
                <div className="add-product-card">

                    <div className="add-product-card-heading">
                        <div>
                            <h2>Product Information</h2>
                            <p>Enter the details of your new product below.</p>
                        </div>

                        <span className="required-label">
                            * Required fields
                        </span>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* PRODUCT NAME */}
                        <div className="add-form-group">
                            <label htmlFor="product-name">
                                Product Name <span>*</span>
                            </label>

                            <input
                                id="product-name"
                                type="text"
                                placeholder="Enter product name"
                                required
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value
                                    })
                                }
                            />
                        </div>

                        {/* DESCRIPTION */}
                        <div className="add-form-group">
                            <label htmlFor="product-description">
                                Product Description <span>*</span>
                            </label>

                            <textarea
                                id="product-description"
                                placeholder="Describe your product..."
                                required
                                rows="5"
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        description: e.target.value
                                    })
                                }
                            />
                        </div>

                        {/* PRICE AND STOCK */}
                        <div className="add-form-row">

                            <div className="add-form-group">
                                <label htmlFor="product-price">
                                    Product Price (₹) <span>*</span>
                                </label>

                                <div className="input-with-symbol">
                                    <span>₹</span>

                                    <input
                                        id="product-price"
                                        type="number"
                                        placeholder="0.00"
                                        required
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                price: e.target.value
                                            })
                                        }
                                    />
                                </div>
                            </div>

                            <div className="add-form-group">
                                <label htmlFor="product-stock">
                                    Stock Quantity <span>*</span>
                                </label>

                                <input
                                    id="product-stock"
                                    type="number"
                                    placeholder="Enter stock quantity"
                                    required
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            stock: e.target.value
                                        })
                                    }
                                />
                            </div>

                        </div>

                        {/* CATEGORY */}
                        <div className="add-form-group">
                            <label htmlFor="product-category">
                                Product Category <span>*</span>
                            </label>

                            <input
                                id="product-category"
                                type="text"
                                placeholder="e.g. Electronics, Fashion, Home"
                                required
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        category: e.target.value
                                    })
                                }
                            />
                        </div>

                        {/* IMAGE UPLOAD */}
                        <div className="add-form-group">

                            <label>
                                Product Image <span>*</span>
                            </label>

                            <div className="product-upload-box">

                                <div className="upload-icon">
                                    <span>☁</span>
                                </div>

                                <h3>Upload Product Image</h3>

                                <p>
                                    Select an image from your device.
                                </p>

                                <label
                                    htmlFor="product-image"
                                    className="upload-button"
                                >
                                    Choose Image
                                </label>

                                <input
                                    id="product-image"
                                    type="file"
                                    accept="image/*"
                                    required
                                    onChange={(e) =>
                                        setImage(e.target.files[0])
                                    }
                                />

                                {image && (
                                    <div className="selected-image">
                                        <span>✓</span>
                                        {image.name}
                                    </div>
                                )}

                                <small>
                                    Image will be uploaded to Cloudinary.
                                </small>

                            </div>

                        </div>

                        {/* FORM ACTIONS */}
                        <div className="add-product-actions">

                            <button
                                type="button"
                                className="cancel-product-btn"
                                onClick={() => navigate('/admin')}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="publish-product-btn"
                            >
                                {loading
                                    ? 'Uploading & Creating...'
                                    : '📦 Publish Product →'}
                            </button>

                        </div>

                    </form>

                </div>

                <div className="add-product-footer">
                    <span>NetMart Admin Panel</span>
                    <span>Product Management</span>
                </div>

            </div>

        </div>
    );
};

export default AddProduct;
