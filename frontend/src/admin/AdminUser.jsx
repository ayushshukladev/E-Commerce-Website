import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminUsers = () => {
    const { token } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            if (!token) {
                setError('No login token found. Please log in again.');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError('');

                const res = await fetch('/api/auth/users', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || `Unable to load users (${res.status}).`);
                }

                setUsers(Array.isArray(data) ? data : data.users || []);
            } catch (err) {
                setUsers([]);
                setError(err.message || 'Unable to load users.');
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [token]);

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

    return (
        <div style={containerStyle}>
            <h2 style={{ color: '#f97316', marginBottom: '20px' }}>User Directory</h2>
            {loading && <p style={{ color: '#a1a1aa' }}>Loading users...</p>}
            {error && <p role="alert" style={{ color: '#f87171' }}>{error}</p>}
            {!loading && !error && users.length === 0 && (
                <p style={{ color: '#a1a1aa' }}>No registered users found.</p>
            )}

            {!loading && !error && users.length > 0 && (
                <div style={{ overflowX: 'auto' }}>
                    <table style={tableStyle}>
                        <thead>
                            <tr style={rowStyle}>
                                <th style={thStyle}>ID</th>
                                <th style={thStyle}>NAME</th>
                                <th style={thStyle}>EMAIL</th>
                                <th style={thStyle}>ROLE</th>
                                <th style={thStyle}>VERIFIED</th>
                                <th style={thStyle}>REGISTERED</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u._id} style={rowStyle}>
                                    <td style={tdStyle}>#{String(u._id || '').slice(-8)}</td>
                                    <td style={tdStyle}>{u.name || 'N/A'}</td>
                                    <td style={tdStyle}>{u.email || 'N/A'}</td>
                                    <td style={tdStyle}>
                                        <span style={{
                                            background: u.role === 'admin' ? 'rgba(234,88,12,0.2)' : 'rgba(16,185,129,0.2)',
                                            color: u.role === 'admin' ? '#f97316' : '#10b981',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.85rem',
                                            fontWeight: 'bold'
                                        }}>
                                            {(u.role || 'user').toUpperCase()}
                                        </span>
                                    </td>
                                    <td style={tdStyle}>{u.verified ? 'Yes' : 'No'}</td>
                                    <td style={tdStyle}>{formatDate(u.createdAt)}</td>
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

export default AdminUsers;
