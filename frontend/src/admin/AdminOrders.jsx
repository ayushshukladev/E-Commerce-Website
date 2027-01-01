import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminOrders = () => {
    const { user, token } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            if (!token) {
                setError('No login token found. Please log in again.');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError('');

                const res = await fetch('/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || `Unable to load orders (${res.status}).`);
                }

                setOrders(Array.isArray(data) ? data : data.orders || []);
            } catch (err) {
                setOrders([]);
                setError(err.message || 'Unable to load orders.');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [token]);

    const updateStatus = async (id, status) => {
        try {
            setError('');
            const res = await fetch(`/api/orders/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || `Unable to update order (${res.status}).`);
            }

            setOrders(prev => prev.map(order =>
                order._id === id
                    ? { ...order, status: data.order?.status || status }
                    : order
            ));
        } catch (err) {
            setError(err.message || 'Unable to update order status.');
        }
    };

    const formatDate = (value) => {
        if (!value) return 'N/A';
        const date = new Date(value);
        return Number.isNaN(date.getTime())
            ? 'N/A'
            : date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
    };

    const getPaymentStatus = (order) =>
        order.paymentId ? 'Paid' : 'Pending';

    return (
        <div style={containerStyle}>
            <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Manage Orders</h2>
            {!user && (
                <p style={{ color: '#f87171' }}>Please log in to view orders.</p>
            )}
            {loading && <p style={{ color: '#a1a1aa' }}>Loading orders...</p>}
            {error && <p role="alert" style={{ color: '#f87171' }}>{error}</p>}
            {!loading && !error && orders.length === 0 && (
                <p style={{ color: '#a1a1aa' }}>No orders found.</p>
            )}

            {!loading && !error && orders.length > 0 && (
                <div style={{ overflowX: 'auto' }}>
                    <table style={tableStyle}>
                        <thead>
                            <tr style={rowStyle}>
                                {[
                                    'ORDER ID',
                                    'CUSTOMER',
                                    'PRODUCTS',
                                    'TOTAL',
                                    'PAYMENT',
                                    'ORDER STATUS',
                                    'DATE'
                                ].map(header => (
                                    <th key={header} style={thStyle}>{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id} style={rowStyle}>
                                    <td style={tdStyle}>#{String(order._id || '').slice(-8)}</td>
                                    <td style={tdStyle}>
                                        <strong>{order.user?.name || order.address?.Fullname || 'Deleted User'}</strong>
                                        <br />
                                        <span style={mutedStyle}>{order.user?.email || 'Email unavailable'}</span>
                                        {order.address?.street && (
                                            <>
                                                <br />
                                                <span style={mutedStyle}>
                                                    {order.address.street}, {order.address.City || ''} {order.address.Postalcode || ''}
                                                </span>
                                            </>
                                        )}
                                    </td>
                                    <td style={tdStyle}>
                                        {(order.items || []).map((item, index) => (
                                            <div key={`${order._id}-${item.productId?._id || item.productId || index}`} style={{ marginBottom: '6px' }}>
                                                {item.productId?.name || 'Deleted product'} × {item.quantity}
                                                <br />
                                                <span style={mutedStyle}>
                                                    ₹{Number(item.price || item.productId?.price || 0).toFixed(2)} each
                                                </span>
                                            </div>
                                        ))}
                                    </td>
                                    <td style={tdStyle}>₹{Number(order.totalPrice || 0).toFixed(2)}</td>
                                    <td style={tdStyle}>
                                        <span style={{
                                            ...badgeStyle,
                                            color: getPaymentStatus(order) === 'Paid' ? '#10b981' : '#f97316',
                                            background: getPaymentStatus(order) === 'Paid'
                                                ? 'rgba(16,185,129,0.2)'
                                                : 'rgba(249,115,22,0.2)'
                                        }}>
                                            {getPaymentStatus(order)}
                                        </span>
                                    </td>
                                    <td style={tdStyle}>
                                        <select
                                            value={order.status || 'pending'}
                                            onChange={event => updateStatus(order._id, event.target.value)}
                                            style={selectStyle}
                                            aria-label={`Order status for ${order._id}`}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                        </select>
                                    </td>
                                    <td style={tdStyle}>{formatDate(order.createdAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const containerStyle = { maxWidth: '1200px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#fafafa' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const rowStyle = { borderBottom: '1px solid rgba(255,255,255,0.1)' };
const thStyle = { padding: '15px', textAlign: 'left', color: '#a1a1aa', fontSize: '0.9rem' };
const tdStyle = { padding: '15px', textAlign: 'left' };
const mutedStyle = { color: '#a1a1aa', fontSize: '0.85rem' };
const badgeStyle = { padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold' };
const selectStyle = { background: '#09090b', color: '#fff', padding: '6px', border: '1px solid #27272a', borderRadius: '4px' };

export default AdminOrders;