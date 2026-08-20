import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        if (identifier && password) {
            try {
                // Determine if it is an email or a phone number based on simple check
                const isEmail = identifier.includes('@');
                const payload = {
                    password: password,
                    ...(isEmail ? { email: identifier } : { phoneNumber: identifier })
                };

                const response = await fetch('http://localhost:8001/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errData = await response.json();
                    throw new Error(errData.detail || "Authentication Failed.");
                }

                const data = await response.json();
                
                // data contains access_token and probably user info decoding.
                localStorage.setItem('admin_auth', JSON.stringify({ 
                    token: data.access_token, 
                    name: data.user?.ownerName || (isEmail ? identifier.split('@')[0] : identifier), 
                    role: data.user?.role || 'Admin',
                    allocated_dashboards: data.user?.allocated_dashboards || []
                }));
                navigate('/dashboard');
            } catch (err) {
                setError(err.message);
            }
        } else {
            setError('Please enter both identifier and password.');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <div style={styles.logoMark}>
                        <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                            <rect width="12" height="12" rx="3" fill="#2563eb" />
                            <rect x="16" width="12" height="12" rx="3" fill="#2563eb" opacity="0.5" />
                            <rect y="16" width="12" height="12" rx="3" fill="#2563eb" opacity="0.5" />
                            <rect x="16" y="16" width="12" height="12" rx="3" fill="#2563eb" />
                        </svg>
                    </div>
                    <h1 style={styles.title}>KK ENTERPRISE</h1>
                    <p style={styles.subtitle}>Welcome back! Please login to your account.</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form}>
                    {error && <div style={{ color: 'red', fontSize: '0.85rem' }}>{error}</div>}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email / Username</label>
                        <input
                            type="text"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            style={styles.input}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            placeholder="Enter your password"
                        />
                    </div>
                    
                    <button type="submit" style={styles.button}>
                        Sign In
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        Don't have an account? <Link to="/register" style={styles.link}>Register as Admin</Link>
                    </p>
                </div>
            </div>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
                body { margin: 0; padding: 0; font-family: 'Sora', sans-serif; }
            `}</style>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f8fafc',
    },
    card: {
        width: '100%',
        maxWidth: '420px',
        padding: '48px',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '32px',
    },
    logoMark: {
        width: '56px',
        height: '56px',
        margin: '0 auto 16px',
        backgroundColor: '#eff6ff',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '8px',
        margin: '0',
    },
    subtitle: {
        fontSize: '0.9rem',
        color: '#64748b',
        margin: '0',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#334155',
    },
    input: {
        padding: '12px 16px',
        fontSize: '0.95rem',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    button: {
        marginTop: '8px',
        padding: '14px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
        transition: 'background-color 0.2s',
    },
    footer: {
        marginTop: '24px',
        textAlign: 'center',
    },
    footerText: {
        fontSize: '0.9rem',
        color: '#64748b',
    },
    link: {
        color: '#2563eb',
        fontWeight: '600',
        textDecoration: 'none',
    }
};

export default Login;
