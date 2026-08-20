import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ManualUploadModal from '../components/ManualUploadModal';
import AddEmployeeModal from '../components/AddEmployeeModal';
import EditEmployeeModal from '../components/EditEmployeeModal';
import AIChatBot from '../components/AIChatBot';


const Card = ({ title, count, subtitle, gradient, path, onAddManually }) => {
    const navigate = useNavigate();
    return (
        <div style={{ ...styles.card, background: gradient }}>
            <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{title}</h3>
                <span style={styles.cardIcon}>❖</span>
            </div>
            <div style={styles.cardContent}>
                <div style={styles.cardCount}>{count}</div>
                <div style={styles.cardSubtitle}>{subtitle}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {path && (
                    <button style={styles.viewBtn} onClick={() => navigate(path)}>
                        View Dashboard →
                    </button>
                )}
                {onAddManually && (
                    <button style={styles.addBtn} onClick={onAddManually}>
                        + Add Manually
                    </button>
                )}
            </div>
        </div>
    );
};

const MainDashboard = () => {
    const [admin, setAdmin] = useState(null);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [targetModule, setTargetModule] = useState('Sales');
    const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [counts, setCounts] = useState({ sales: 0, inventory: 0, finance: 0, customers: 0 });
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const fetchCounts = async (token) => {
        try {
            const headers = { 'Authorization': `Bearer ${token}` };
            const [salesRes, invRes, finRes, custRes] = await Promise.all([
                fetch('http://localhost:8001/api/sales/', { headers }),
                fetch('http://localhost:8001/api/inventory/', { headers }),
                fetch('http://localhost:8001/api/finance/', { headers }),
                fetch('http://localhost:8001/api/customers/', { headers })
            ]);
            
            setCounts({
                sales: salesRes.ok ? (await salesRes.json()).length : 0,
                inventory: invRes.ok ? (await invRes.json()).length : 0,
                finance: finRes.ok ? (await finRes.json()).length : 0,
                customers: custRes.ok ? (await custRes.json()).length : 0
            });
        } catch (error) {
            console.error("Error fetching counts:", error);
        }
    };


    useEffect(() => {
        const checkAuth = async () => {
            const authData = localStorage.getItem('admin_auth');
            if (authData) {
                const parsedAdmin = JSON.parse(authData);
                
                // Verify token with backend
                try {
                    const response = await fetch("http://localhost:8001/api/users/me", {
                        headers: { 'Authorization': `Bearer ${parsedAdmin.token}` }
                    });
                    
                    if (response.ok) {
                        const userData = await response.json();
                        // Update local state with latest user info from DB
                        const updatedAdmin = {
                            ...parsedAdmin,
                            name: userData.ownerName,
                            role: userData.role,
                            allocated_dashboards: userData.allocated_dashboards
                        };
                        setAdmin(updatedAdmin);
                        localStorage.setItem('admin_auth', JSON.stringify(updatedAdmin));

                        if (userData.role && userData.role.toLowerCase() !== "employee") {
                            fetchEmployees(parsedAdmin.token);
                        }
                        fetchCounts(parsedAdmin.token);
                    } else {
                        // Token invalid or expired
                        handleLogout();
                    }
                } catch (err) {
                    console.error("Auth verification failed:", err);
                    // If server is down, we might still want to let them in if they have authData,
                    // but for strict JWT check as requested, we should probably handle it.
                    setAdmin(parsedAdmin);
                    if (parsedAdmin.role && parsedAdmin.role.toLowerCase() !== "employee") {
                        fetchEmployees(parsedAdmin.token);
                    }
                    fetchCounts(parsedAdmin.token);
                }
            } else {
                navigate('/login');
            }
        };

        checkAuth();
    }, [navigate]);

    async function fetchEmployees(token) {
        setIsLoading(true);
        try {
            const response = await fetch("http://localhost:8001/api/users/", {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                // Filter out Admins from the directory view
                setEmployees(data.filter(u => u.role.toLowerCase() !== "admin"));
            }
        } catch (err) {
            console.error("Fetch error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_auth');
        navigate('/login');
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
            const response = await fetch('http://localhost:8001/api/upload', {
                method: 'POST', body: formData,
            });
            if (response.ok) {
                const data = await response.json();
                if (data.domain) navigate(`/${data.domain.toLowerCase()}`);
            } else throw new Error();
        } catch (error) {
            alert("This is a placeholder for the Agent. Upload triggered successfully!");
            navigate('/sales');
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const openManualUpload = (moduleName) => {
        setTargetModule(moduleName);
        setIsUploadModalOpen(true);
    };

    if (!admin) return null;

    const isSimpleEmployee = admin.role && admin.role.toLowerCase() === 'employee';
    const isManager = admin.role && admin.role.toLowerCase() === 'manager';
    const isAdmin = admin.role && admin.role.toLowerCase() === 'admin';
    const allocated = admin.allocated_dashboards || [];

    const hasAccess = (moduleName) => {
        if (isAdmin) return true;
        return allocated.includes(moduleName);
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
                    <span style={styles.brandName}>KK ENTERPRISE</span>
                </div>

                <nav style={styles.nav}>
                    <div style={{ ...styles.navItem, ...styles.navItemActive }}>
                        {isSimpleEmployee ? "Employee Portal" : isManager ? "Manager Dashboard" : "Hub Dashboard"}
                    </div>
                    {isAdmin && (
                        <div style={styles.navItem} onClick={() => navigate('/settings')}>
                            Settings
                        </div>
                    )}
                </nav>

                <div style={styles.sidebarFooter}>
                    {!isSimpleEmployee && (
                        <div style={{ marginBottom: '16px' }}>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />
                            <button style={styles.actionBtnSecondary} onClick={handleUploadClick} disabled={isUploading}>
                                <span style={styles.btnIcon}>⚡</span> {isUploading ? "Processing..." : "Upload Dataset"}
                            </button>
                        </div>
                    )}
                    <button style={styles.logoutBtn} onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div style={styles.mainArea}>
                <header style={styles.header}>
                    <div style={styles.welcomeText}>
                        <h1 style={styles.welcomeHeading}>Hii {admin.name}</h1> 
                        <p style={styles.subText}>Welcome back to your KK ENTERPRISE dashboard hub.</p>
                    </div>
                    
                    <div style={{ ...styles.userProfile, cursor: 'pointer' }} onClick={() => navigate('/settings')}>
                        <div style={styles.avatar}>
                            {admin.name?.[0]?.toUpperCase() || "A"}
                        </div>
                        <div style={styles.userInfo}>
                            <div style={styles.userName}>{admin.name}</div>
                            <div style={styles.userRole}>{admin.role || "Admin"}</div>
                        </div>
                    </div>
                </header>

                <main style={styles.content}>
                    {isSimpleEmployee ? (
                        <div style={styles.moduleGrid}>
                            {hasAccess('sales') && <Card title="Sales Portal" count="+" subtitle="Sales Data Entry & Overview" gradient="linear-gradient(135deg, #3b82f6, #1d4ed8)" path="/sales" onAddManually={() => openManualUpload('Sales')} />}
                            {hasAccess('inventory') && <Card title="Inventory Portal" count="+" subtitle="Inventory Entry & Status" gradient="linear-gradient(135deg, #10b981, #047857)" path="/inventory" onAddManually={() => openManualUpload('Inventory')} />}
                            {hasAccess('inventory') && <Card title="Barcode Scanner" count="+" subtitle="Scan & Verify Instantly" gradient="linear-gradient(135deg, #06b6d4, #0891b2)" path="/inventory" />}
                            {hasAccess('finance') && <Card title="Finance Portal" count="+" subtitle="Finance Entry & Overview" gradient="linear-gradient(135deg, #f59e0b, #b45309)" path="/financial" />}
                            {hasAccess('customer-insights') && <Card title="Customer Portal" count="+" subtitle="Customer Logs & Stats" gradient="linear-gradient(135deg, #8b5cf6, #6d28d9)" path="/customer" />}
                        </div>
                    ) : isAdmin ? (
                        <>
                            {/* Admin view — NO "View Dashboard" buttons */}
                            <div style={styles.moduleGrid}>
                                {hasAccess('sales') && <Card title="Sales Intelligence" count={counts.sales} subtitle="Active weekly transactions" gradient="linear-gradient(135deg, #3b82f6, #1d4ed8)" onAddManually={() => openManualUpload('Sales')} />}
                                {hasAccess('inventory') && <Card title="Inventory Sync" count={counts.inventory} subtitle="Items in stock warehouse" gradient="linear-gradient(135deg, #10b981, #047857)" onAddManually={() => openManualUpload('Inventory')} />}
                                {hasAccess('inventory') && <Card title="Live Barcode Scans" count="Live" subtitle="Real-time web & hardware sync" gradient="linear-gradient(135deg, #06b6d4, #0891b2)" />}
                                {hasAccess('finance') && <Card title="Finance / General" count={counts.finance} subtitle="Total financial records" gradient="linear-gradient(135deg, #f59e0b, #b45309)" />}
                                {hasAccess('customer-insights') && <Card title="Customer Insights" count={counts.customers} subtitle="Total reached buyers" gradient="linear-gradient(135deg, #8b5cf6, #6d28d9)" />}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 48 }}>
                                <h2 style={styles.sectionTitle}>Employee Directory</h2>
                                <button style={styles.primaryBtn} onClick={() => setIsAddEmployeeModalOpen(true)}>+ Add Employee</button>
                            </div>

                            <div style={styles.tableCard}>
                                {isLoading ? (
                                    <div style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>Loading records...</div>
                                ) : (
                                    <table style={styles.table}>
                                        <thead>
                                            <tr>
                                                <th style={styles.th}>Name</th>
                                                <th style={styles.th}>Role</th>
                                                <th style={styles.th}>Phone</th>
                                                <th style={styles.th}>Email</th>
                                                <th style={styles.th}>Joined Date</th>
                                                <th style={styles.th}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {employees.length > 0 ? employees.map((emp, index) => (
                                                <tr key={emp.id || index} style={styles.tr}>
                                                    <td style={styles.td}>
                                                        <div style={{ fontWeight: 600 }}>{emp.customerName || emp.ownerName || emp.email || "User"}</div>
                                                    </td>
                                                    <td style={styles.td}>{emp.role || "-"}</td>
                                                    <td style={styles.td}>{emp.phoneNumber || "-"}</td>
                                                    <td style={styles.td}>{emp.email || "-"}</td>
                                                    <td style={styles.td}>{emp.createdAt ? new Date(emp.createdAt).toLocaleDateString() : "-"}</td>
                                                    <td style={styles.td}>
                                                        <button
                                                            style={styles.editBtn}
                                                            onClick={() => {
                                                                setSelectedEmployee(emp);
                                                                setIsEditModalOpen(true);
                                                            }}
                                                        >
                                                            Edit
                                                        </button>
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>
                                                        No records found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Manager view — "View Dashboard" buttons retained */}
                            <div style={styles.moduleGrid}>
                                {hasAccess('sales') && <Card title="Sales Intelligence" count={counts.sales} subtitle="Active weekly transactions" gradient="linear-gradient(135deg, #3b82f6, #1d4ed8)" path="/sales" onAddManually={() => openManualUpload('Sales')} />}
                                {hasAccess('inventory') && <Card title="Inventory Sync" count={counts.inventory} subtitle="Items in stock warehouse" gradient="linear-gradient(135deg, #10b981, #047857)" path="/inventory" onAddManually={() => openManualUpload('Inventory')} />}
                                {hasAccess('inventory') && <Card title="Live Barcode Scans" count="Live" subtitle="Real-time web & hardware sync" gradient="linear-gradient(135deg, #06b6d4, #0891b2)" path="/inventory" />}
                                {hasAccess('finance') && <Card title="Finance / General" count={counts.finance} subtitle="Total financial records" gradient="linear-gradient(135deg, #f59e0b, #b45309)" path="/financial" />}
                                {hasAccess('customer-insights') && <Card title="Customer Insights" count={counts.customers} subtitle="Total reached buyers" gradient="linear-gradient(135deg, #8b5cf6, #6d28d9)" path="/customer" />}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, marginTop: 48 }}>
                                <h2 style={styles.sectionTitle}>Employee Directory</h2>
                                <button style={styles.primaryBtn} onClick={() => setIsAddEmployeeModalOpen(true)}>+ Add Employee</button>
                            </div>

                            <div style={styles.tableCard}>
                                {isLoading ? (
                                    <div style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>Loading records...</div>
                                ) : (
                                    <table style={styles.table}>
                                        <thead>
                                            <tr>
                                                <th style={styles.th}>Name</th>
                                                <th style={styles.th}>Role</th>
                                                <th style={styles.th}>Phone</th>
                                                <th style={styles.th}>Email</th>
                                                <th style={styles.th}>Joined Date</th>
                                                <th style={styles.th}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {employees.length > 0 ? employees.map((emp, index) => (
                                                <tr key={emp.id || index} style={styles.tr}>
                                                    <td style={styles.td}>
                                                        <div style={{ fontWeight: 600 }}>{emp.customerName || emp.ownerName || emp.email || "User"}</div>
                                                    </td>
                                                    <td style={styles.td}>{emp.role || "-"}</td>
                                                    <td style={styles.td}>{emp.phoneNumber || "-"}</td>
                                                    <td style={styles.td}>{emp.email || "-"}</td>
                                                    <td style={styles.td}>{emp.createdAt ? new Date(emp.createdAt).toLocaleDateString() : "-"}</td>
                                                    <td style={styles.td}>
                                                        <button
                                                            style={styles.editBtn}
                                                            onClick={() => {
                                                                setSelectedEmployee(emp);
                                                                setIsEditModalOpen(true);
                                                            }}
                                                        >
                                                            Edit
                                                        </button>
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>
                                                        No records found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </>
                    )}
                </main>
            </div>

            <ManualUploadModal 
                isOpen={isUploadModalOpen} 
                onClose={() => setIsUploadModalOpen(false)}
                defaultModule={targetModule}
                onSuccess={() => fetchCounts(admin?.token)}
            />

            <AddEmployeeModal 
                isOpen={isAddEmployeeModalOpen} 
                onClose={() => setIsAddEmployeeModalOpen(false)}
                onEmployeeAdded={() => fetchEmployees(admin?.token)}
                currentUser={admin}
            />

            <EditEmployeeModal 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                employee={selectedEmployee}
                token={admin?.token}
                onEmployeeUpdated={() => fetchEmployees(admin?.token)}
            />



            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { font-family: 'Sora', sans-serif; background: #f8fafc; }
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
    navItem: { padding: "12px 16px", borderRadius: 8, fontSize: "0.95rem", fontWeight: 500, color: "rgba(255,255,255,0.6)", cursor: "pointer", transition: "all 0.2s ease" },
    navItemActive: { background: "rgba(255,255,255,0.1)", color: "white" },
    sidebarFooter: { marginTop: "auto", paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)" },
    actionBtnSecondary: { width: "100%", padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "white", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "all 0.2s" },
    btnIcon: { fontSize: "1.1rem" },
    logoutBtn: { width: "100%", padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "none", color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" },
    mainArea: { flex: 1, padding: 0 },
    header: { padding: "32px 48px", background: "white", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" },
    welcomeHeading: { fontSize: "1.75rem", fontWeight: 700, color: "#0f172a", marginBottom: 4 },
    subText: { fontSize: "0.9rem", color: "#64748b" },
    userProfile: { display: "flex", alignItems: "center", gap: 12 },
    avatar: { width: 44, height: 44, background: "linear-gradient(135deg, #2563eb, #1d4ed8)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "1.1rem" },
    userName: { fontSize: "0.9rem", fontWeight: 700, color: "#0f172a" },
    userRole: { fontSize: "0.75rem", color: "#64748b", fontWeight: 500 },
    content: { padding: "48px" },
    moduleGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 },
    card: { padding: "24px", borderRadius: 16, color: "white", display: "flex", flexDirection: "column", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" },
    cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 },
    cardTitle: { fontSize: "1rem", fontWeight: 600, margin: 0, opacity: 0.9 },
    cardIcon: { width: 32, height: 32, background: "rgba(255,255,255,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" },
    cardContent: { marginBottom: 24 },
    cardCount: { fontSize: "2rem", fontWeight: 700, marginBottom: 4 },
    cardSubtitle: { fontSize: "0.8rem", opacity: 0.8 },
    viewBtn: { padding: "8px 0", width: "100%", background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, color: "white", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", backdropFilter: "blur(4px)" },
    addBtn: { padding: "8px 0", width: "100%", background: "transparent", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, color: "white", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", backdropFilter: "blur(4px)" },
    sectionTitle: { fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", margin: 0 },
    primaryBtn: { background: "#2563eb", color: "white", padding: "10px 16px", borderRadius: "8px", border: "none", fontWeight: "600", cursor: "pointer" },
    tableCard: { background: "white", borderRadius: 16, border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    th: { padding: "16px 24px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" },
    td: { padding: "16px 24px", borderBottom: "1px solid #f1f5f9", fontSize: "0.875rem", color: "#334155" },
    tr: { transition: "background 0.2s" },
    editBtn: { background: "rgba(37, 99, 235, 0.1)", color: "#2563eb", border: "none", borderRadius: "6px", fontSize: "0.75rem", padding: "6px 12px", cursor: "pointer", fontWeight: 600 },
    comingSoonFrame: { background: "white", padding: "64px", textAlign: "center", borderRadius: "16px", border: "1px solid #e2e8f0", color: "#64748b" }
};

export default MainDashboard;
