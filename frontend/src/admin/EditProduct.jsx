
import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';

const EditProduct = () => {
    const { id } = useParams();
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: ''
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');

    // Fetch existing product
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setFetching(true);
                setError('');

                const res = await fetch(`/api/products/${id}`);

                if (!res.ok) {
                    throw new Error('Product not found or unable to load.');
                }

                const data = await res.json();

                setFormData({
                    name: data.name || '',
                    description: data.description || '',
                    price: data.price ?? '',
                    category: data.category || '',
                    stock: data.stock ?? data.countInStock ?? ''
                });

            } catch (err) {
                console.error('Fetch product error:', err);
                setError(err.message);
            } finally {
                setFetching(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Update product
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token) {
            setError('Please login as admin again.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const data = new FormData();

            data.append('name', formData.name);
            data.append('description', formData.description);
            data.append('price', formData.price);
            data.append('category', formData.category);
            data.append('stock', formData.stock);

            if (image) {
                data.append('image', image);
            }

            const res = await fetch(`/api/products/${id}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: data
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || 'Product update failed');
            }

            alert('Product updated successfully!');
            navigate('/admin/products');

        } catch (err) {
            console.error('Update product error:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div style={pageStyle}>
                <h2 style={{ color: '#f97316' }}>Loading product...</h2>
            </div>
        );
    }

    if (error && !formData.name) {
        return (
            <div style={pageStyle}>
                <h2 style={{ color: '#f97316' }}>Unable to Edit Product</h2>
                <p style={{ color: '#fca5a5' }}>{error}</p>
                <button
                    onClick={() => navigate('/admin/products')}
                    style={buttonStyle}
                >
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div style={pageStyle}>

            <div style={containerStyle}>

                <h2 style={{ color: '#f97316', marginBottom: '10px' }}>
                    Edit Product
                </h2>

                <p style={{ color: '#a1a1aa', marginBottom: '25px' }}>
                    Update your product information.
                </p>

                {error && (
                    <p style={{ color: '#fca5a5', marginBottom: '15px' }}>
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} style={formStyle}>

                    <label>Product Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        placeholder="Description"
                        required
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <label>Price (₹)</label>
                    <input
                        type="number"
                        name="price"
                        min="0"
                        required
                        value={formData.price}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        required
                        value={formData.category}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <label>Stock Quantity</label>
                    <input
                        type="number"
                        name="stock"
                        min="0"
                        required
                        value={formData.stock}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <div style={uploadStyle}>
                        <label>Replace Product Image (Optional)</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0] || null)}
                            style={{ color: '#fff', marginTop: '12px' }}
                        />

                        {image && (
                            <p style={{ color: '#fb923c' }}>
                                Selected: {image.name}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={buttonStyle}
                    >
                        {loading ? 'Updating...' : '✎ Update Product'}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/admin/products')}
                        style={cancelStyle}
                    >
                        Cancel
                    </button>

                </form>
            </div>
        </div>
    );
};

const pageStyle = {
    minHeight: '100vh',
    padding: '40px 20px',
    background: '#09090b',
    color: '#fff'
};

const containerStyle = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '35px',
    background: '#18181b',
    borderRadius: '12px',
    border: '1px solid #27272a'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
};

const inputStyle = {
    padding: '13px',
    background: '#09090b',
    border: '1px solid #3f3f46',
    borderRadius: '7px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none'
};

const uploadStyle = {
    padding: '15px',
    border: '1px dashed #f97316',
    borderRadius: '8px',
    marginTop: '10px'
};

const buttonStyle = {
    padding: '13px',
    background: '#f97316',
    color: '#fff',
    border: 'none',
    borderRadius: '7px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px'
};

const cancelStyle = {
    padding: '12px',
    background: '#27272a',
    color: '#fff',
    border: 'none',
    borderRadius: '7px',
    cursor: 'pointer'
};

export default EditProduct;
