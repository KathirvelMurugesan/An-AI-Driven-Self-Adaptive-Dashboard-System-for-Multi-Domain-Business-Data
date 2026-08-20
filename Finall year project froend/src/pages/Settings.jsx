import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
    const navigate = useNavigate();
    const [admin, setAdmin] = useState(null);
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const authData = localStorage.getItem('admin_auth');
        if (authData) {
            setAdmin(JSON.parse(authData));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    if (!admin) return null;

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1000);
    };

    return (
        <div style={styles.root}>
            <div style={styles.sidebar}>
                <div style={styles.sidebarBrand}>
                    <div style={styles.logoMark}>
                        <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                            <rect width="12" height="12" rx="3" fill="white" />
                            <rect x="16" width="12" height="12" rx="3" fill="white" opacity="0.5" />
                            <rect y="16" width="12" height="12" rx="3" fill="white" opacity="0.5" />
                            <rect x="16" y="16" width="12" height="12" rx="3" fill="white" />
                        </svg>
                    </div>
                    <span style={styles.brandName}>Settings</span>
                </div>

                <nav style={styles.nav}>
                    <div 
                        className="settings-nav-item"
                        style={{ ...styles.navItem, ...(activeTab === 'profile' ? styles.navItemActive : {}) }} 
                        onClick={() => setActiveTab('profile')}
                    >
                        <span style={{ marginRight: '10px' }}>👤</span> User Profile
                    </div>
                    <div 
                        className="settings-nav-item"
                        style={{ ...styles.navItem, ...(activeTab === 'appearance' ? styles.navItemActive : {}) }} 
                        onClick={() => setActiveTab('appearance')}
                    >
                        <span style={{ marginRight: '10px' }}>✨</span> Appearance
                    </div>
                    <div 
                        className="settings-nav-item"
                        style={{ ...styles.navItem, ...(activeTab === 'notifications' ? styles.navItemActive : {}) }} 
                        onClick={() => setActiveTab('notifications')}
                    >
                        <span style={{ marginRight: '10px' }}>🔔</span> Notifications
                    </div>
                    <div 
                        className="settings-nav-item"
                        style={{ ...styles.navItem, ...(activeTab === 'security' ? styles.navItemActive : {}) }} 
                        onClick={() => setActiveTab('security')}
                    >
                        <span style={{ marginRight: '10px' }}>🔒</span> Security
                    </div>
                </nav>

                <div style={styles.sidebarFooter}>
                    <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>
                        ← Back to Dashboard
                    </button>
                </div>
            </div>

            <div style={styles.mainArea}>
                <header style={styles.header}>
                    <div style={styles.welcomeText}>
                        <h1 style={styles.welcomeHeading}>Account Settings</h1> 
                        <p style={styles.subText}>Manage your preferences, appearance, and configurations.</p>
                    </div>
                </header>

                <main style={styles.content}>
                    <div style={styles.cardContainer}>
                        {activeTab === 'profile' && (
                            <div style={styles.card}>
                                <div style={styles.cardHeader}>
                                    <h2 style={styles.sectionTitle}>Profile Information</h2>
                                    <p style={styles.sectionSubTitle}>Update your account's profile information and email address.</p>
                                </div>
                                <div style={styles.formGrid}>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Full Name</label>
                                        <input type="text" style={styles.input} defaultValue={admin.name || admin.ownerName || "User"} />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Email Address</label>
                                        <input type="email" style={styles.input} defaultValue={admin.email || "user@kkenterprise.com"} />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Phone Number</label>
                                        <input type="text" style={styles.input} defaultValue={admin.phoneNumber || "+1 234 567 890"} />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Role</label>
                                        <input type="text" style={{...styles.input, background: '#f1f5f9', color: '#64748b'}} defaultValue={admin.role || "Admin"} disabled />
                                    </div>
                                </div>
                                <div style={styles.actionRow}>
                                    <button style={styles.primaryBtn} onClick={handleSave}>
                                        {isSaving ? "Saving..." : "Save Changes"}
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'appearance' && (
                            <div style={styles.card}>
                                <div style={styles.cardHeader}>
                                    <h2 style={styles.sectionTitle}>Appearance Settings</h2>
                                    <p style={styles.sectionSubTitle}>Customize the look and feel of your workspace.</p>
                                </div>
                                <div style={styles.themeOptions}>
                                    <div style={{ ...styles.themeBox, ...styles.themeBoxActive }}>
                                        <div style={styles.themePreviewLight}>
                                            <div style={styles.previewHeader}></div>
                                            <div style={styles.previewSidebar}></div>
                                        </div>
                                        <span style={styles.themeLabel}>Light Mode</span>
                                    </div>
                                    <div style={{ ...styles.themeBox }}>
                                        <div style={styles.themePreviewDark}>
                                            <div style={styles.previewHeaderDark}></div>
                                            <div style={styles.previewSidebarDark}></div>
                                        </div>
                                        <span style={styles.themeLabel}>Dark Mode</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div style={styles.card}>
                                <div style={styles.cardHeader}>
                                    <h2 style={styles.sectionTitle}>Notification Preferences</h2>
                                    <p style={styles.sectionSubTitle}>Choose what updates you want to receive.</p>
                                </div>
                                <div style={styles.toggleList}>
                                    <div style={styles.toggleRow}>
                                        <div style={styles.toggleInfo}>
                                            <div style={styles.toggleTitle}>Email Alerts for New Uploads</div>
                                            <div style={styles.toggleDesc}>Receive an email when new data is uploaded to your dashboards.</div>
                                        </div>
                                        <label className="switch">
                                            <input type="checkbox" defaultChecked />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                    <div style={styles.toggleRow}>
                                        <div style={styles.toggleInfo}>
                                            <div style={styles.toggleTitle}>Weekly Summary Reports</div>
                                            <div style={styles.toggleDesc}>Get a weekly email detailing the performance of your modules.</div>
                                        </div>
                                        <label className="switch">
                                            <input type="checkbox" defaultChecked />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                    <div style={styles.toggleRow}>
                                        <div style={styles.toggleInfo}>
                                            <div style={styles.toggleTitle}>System Maintenance Alerts</div>
                                            <div style={styles.toggleDesc}>Important notifications about platform maintenance and downtime.</div>
                                        </div>
                                        <label className="switch">
                                            <input type="checkbox" defaultChecked />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div style={styles.card}>
                                <div style={styles.cardHeader}>
                                    <h2 style={styles.sectionTitle}>Security Settings</h2>
                                    <p style={styles.sectionSubTitle}>Manage your password and security preferences.</p>
                                </div>
                                <div style={styles.formGrid}>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Current Password</label>
                                        <input type="password" style={styles.input} placeholder="Enter current password" />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>New Password</label>
                                        <input type="password" style={styles.input} placeholder="Enter new password" />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Confirm New Password</label>
                                        <input type="password" style={styles.input} placeholder="Confirm new password" />
                                    </div>
                                </div>
                                <div style={styles.actionRow}>
                                    <button style={styles.primaryBtn} onClick={handleSave}>
                                        {isSaving ? "Updating..." : "Update Password"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .settings-nav-item:hover {
                    background: rgba(255,255,255,0.05);
                }
                
                /* Switch Toggle Styles */
                .switch { position: relative; display: inline-block; width: 44px; height: 24px; }
                .switch input { opacity: 0; width: 0; height: 0; }
                .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #cbd5e1; transition: .4s; border-radius: 24px; }
                .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
                input:checked + .slider { background-color: #2563eb; }
                input:checked + .slider:before { transform: translateX(20px); }
            `}</style>
        </div>
    );
};

const styles = {
    root: { display: "flex", minHeight: "100vh", fontFamily: "'Sora', sans-serif", background: "#f8fafc" },
    sidebar: { width: 280, background: "#0f172a", padding: "32px 24px", display: "flex", flexDirection: "column", color: "white", height: "100vh", position: "sticky", top: 0 },
    sidebarBrand: { display: "flex", alignItems: "center", gap: 12, marginBottom: 48 },
    logoMark: { width: 38, height: 38, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)" },
    brandName: { fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em" },
    nav: { display: "flex", flexDirection: "column", gap: 8, flex: 1 },
    navItem: { padding: "12px 16px", borderRadius: 8, fontSize: "0.95rem", fontWeight: 500, color: "rgba(255,255,255,0.6)", cursor: "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center" },
    navItemActive: { background: "rgba(255,255,255,0.1)", color: "white" },
    sidebarFooter: { marginTop: "auto", paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)" },
    backBtn: { width: "100%", padding: "12px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, color: "white", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" },
    
    mainArea: { flex: 1, padding: 0, overflowY: "auto" },
    header: { padding: "40px 48px", background: "linear-gradient(to right, #ffffff, #f8fafc)", borderBottom: "1px solid #e2e8f0", position: "sticky", top: 0, zIndex: 10 },
    welcomeHeading: { fontSize: "2rem", fontWeight: 700, color: "#0f172a", marginBottom: 8, letterSpacing: "-0.02em" },
    subText: { fontSize: "1rem", color: "#64748b" },
    
    content: { padding: "48px", maxWidth: "900px", margin: "0 auto" },
    cardContainer: { animation: "fadeIn 0.4s ease-out" },
    card: { background: "white", borderRadius: 16, border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)", overflow: "hidden" },
    cardHeader: { padding: "32px", borderBottom: "1px solid #f1f5f9", background: "#fcfcfd" },
    sectionTitle: { fontSize: "1.25rem", fontWeight: 600, color: "#0f172a", marginBottom: 8 },
    sectionSubTitle: { fontSize: "0.9rem", color: "#64748b", margin: 0 },
    
    formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "32px" },
    formGroup: { display: "flex", flexDirection: "column", gap: 8 },
    label: { fontSize: "0.85rem", fontWeight: 600, color: "#475569" },
    input: { padding: "12px 16px", borderRadius: 8, border: "1px solid #cbd5e1", fontSize: "0.95rem", color: "#0f172a", outline: "none", transition: "border-color 0.2s, box-shadow 0.2s", fontFamily: "inherit" },
    
    actionRow: { padding: "24px 32px", background: "#f8fafc", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "flex-end" },
    primaryBtn: { background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", padding: "12px 24px", borderRadius: "8px", border: "none", fontWeight: "600", fontSize: "0.95rem", cursor: "pointer", transition: "transform 0.1s, box-shadow 0.2s", boxShadow: "0 4px 6px -1px rgba(37,99,235,0.2)" },
    
    themeOptions: { display: "flex", gap: "24px", padding: "32px" },
    themeBox: { width: "200px", cursor: "pointer", transition: "transform 0.2s", display: "flex", flexDirection: "column", gap: "12px" },
    themeBoxActive: { transform: "scale(1.02)" },
    themePreviewLight: { height: "120px", background: "#f8fafc", borderRadius: "12px", border: "2px solid #2563eb", padding: "8px", display: "flex", gap: "8px", boxShadow: "0 10px 15px -3px rgba(37,99,235,0.1)" },
    themePreviewDark: { height: "120px", background: "#0f172a", borderRadius: "12px", border: "2px solid #e2e8f0", padding: "8px", display: "flex", gap: "8px" },
    previewSidebar: { width: "30%", height: "100%", background: "#e2e8f0", borderRadius: "6px" },
    previewHeader: { flex: 1, height: "20px", background: "white", borderRadius: "6px", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" },
    previewSidebarDark: { width: "30%", height: "100%", background: "#1e293b", borderRadius: "6px" },
    previewHeaderDark: { flex: 1, height: "20px", background: "#1e293b", borderRadius: "6px" },
    themeLabel: { textAlign: "center", fontSize: "0.9rem", fontWeight: 600, color: "#334155" },
    
    toggleList: { display: "flex", flexDirection: "column" },
    toggleRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 32px", borderBottom: "1px solid #f1f5f9" },
    toggleInfo: { display: "flex", flexDirection: "column", gap: 4 },
    toggleTitle: { fontSize: "1rem", fontWeight: 600, color: "#0f172a" },
    toggleDesc: { fontSize: "0.85rem", color: "#64748b" }
};

export default Settings;
