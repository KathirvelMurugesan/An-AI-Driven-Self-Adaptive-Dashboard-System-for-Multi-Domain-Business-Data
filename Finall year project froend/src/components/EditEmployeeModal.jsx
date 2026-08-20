import React, { useState, useEffect } from 'react';

const EditEmployeeModal = ({ isOpen, onClose, employee, token, onEmployeeUpdated }) => {
    const [formData, setFormData] = useState({
        ownerName: '',
        phoneNumber: '',
        email: '',
        role: 'Employee'
    });
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (employee) {
            setFormData({
                ownerName: employee.ownerName || employee.customerName || '',
                phoneNumber: employee.phoneNumber || '',
                email: employee.email || '',
                role: employee.role || 'Employee'
            });
        }
    }, [employee]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        const payload = {
            ownerName: formData.ownerName,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            role: formData.role
        };

        try {
            const response = await fetch(`http://localhost:8001/api/users/${employee.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || "Update Failed.");
            }

            // Success
            onEmployeeUpdated && onEmployeeUpdated();
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Edit Employee</h2>
                    <button style={styles.closeBtn} onClick={onClose} disabled={isSubmitting}>&times;</button>
                </div>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    {error && <div style={{ color: '#ef4444', fontSize: '0.85rem' }}>{error}</div>}

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Employee Name</label>
                            <input name="ownerName" type="text" style={styles.input} required value={formData.ownerName} onChange={handleChange} placeholder="John Doe" />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Phone Number</label>
                            <input name="phoneNumber" type="tel" style={styles.input} required value={formData.phoneNumber} onChange={handleChange} placeholder="+1234567890" />
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input name="email" type="email" style={styles.input} required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Role</label>
                            <select name="role" style={styles.input} value={formData.role} onChange={handleChange}>
                                <option value="Employee">Employee</option>
                                <option value="Manager">Manager</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <div style={styles.footer}>
                        <button type="button" style={styles.cancelBtn} onClick={onClose} disabled={isSubmitting}>Cancel</button>
                        <button type="submit" style={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? "Updating..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const styles = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 },
    modal: { backgroundColor: 'white', borderRadius: '16px', padding: '32px', width: '100%', maxWidth: '500px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', fontFamily: "'Sora', sans-serif" },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { margin: 0, fontSize: '1.25rem', color: '#0f172a' },
    closeBtn: { background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 },
    row: { display: 'flex', gap: '16px' },
    label: { fontSize: '0.875rem', fontWeight: '600', color: '#334155' },
    input: { padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '0.95rem', fontFamily: 'inherit', backgroundColor: 'white' },
    footer: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' },
    cancelBtn: { padding: '10px 16px', backgroundColor: 'transparent', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
    submitBtn: { padding: '10px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }
};

export default EditEmployeeModal;
