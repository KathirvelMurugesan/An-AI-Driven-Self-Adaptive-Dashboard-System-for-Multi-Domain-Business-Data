import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        phoneNumber: '',
        telephoneNumber: '',
        password: '',
        confirmPassword: '',
        companyName: '',
        companySize: '',
        companyAddressNumber: '',
        companyAddress: '',
        companyPhoneNumber: '',
        state: '',
        pincode: '',
        gstNumber: '',
        panCardNumber: '',
        bankAccountNumber: '',
        bankHolderName: '',
        bankName: '',
        bankIFSCCode: '',
        role: 'Admin'
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => {
        if (step === 1 && formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        setError(null);
        setStep(step + 1);
    };

    const prevStep = () => {
        setError(null);
        setStep(step - 1);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        setError(null);
        setLoading(true);

        try {
            // Note: We construct ownerName from firstName and lastName for backend compatibility
            const payload = {
                ...formData,
                ownerName: `${formData.firstName} ${formData.lastName}`.trim()
            };

            const response = await fetch('http://localhost:8001/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || "Registration Failed.");
            }

            navigate('/login');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const renderProgressBar = () => (
        <div style={styles.progressContainer}>
            <div style={styles.progressStep}>
                <div style={step >= 1 ? styles.stepActive : styles.stepInactive}>1</div>
                <span style={step >= 1 ? styles.stepTextActive : styles.stepTextInactive}>Personal</span>
            </div>
            <div style={{ ...styles.progressLine, backgroundColor: step >= 2 ? '#2563eb' : '#e2e8f0' }} />
            <div style={styles.progressStep}>
                <div style={step >= 2 ? styles.stepActive : styles.stepInactive}>2</div>
                <span style={step >= 2 ? styles.stepTextActive : styles.stepTextInactive}>Company</span>
            </div>
            <div style={{ ...styles.progressLine, backgroundColor: step >= 3 ? '#2563eb' : '#e2e8f0' }} />
            <div style={styles.progressStep}>
                <div style={step >= 3 ? styles.stepActive : styles.stepInactive}>3</div>
                <span style={step >= 3 ? styles.stepTextActive : styles.stepTextInactive}>Legal & Bank</span>
            </div>
        </div>
    );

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
                    <h1 style={styles.title}>Create Admin Account</h1>
                    <p style={styles.subtitle}>Join KK enterprises and manage your business.</p>
                </div>

                {renderProgressBar()}

                {error && <div style={styles.errorText}>{error}</div>}

                <div style={styles.formContainer}>
                    {step === 1 && (
                        <div style={styles.fadeContainer}>
                            <h3 style={styles.sectionTitle}>Personal Details</h3>
                            <div style={styles.grid}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>First Name *</label>
                                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={styles.input} placeholder="First Name" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Last Name *</label>
                                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={styles.input} placeholder="Last Name" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Username *</label>
                                    <input type="text" name="username" value={formData.username} onChange={handleChange} style={styles.input} placeholder="Unique Username" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Email Address *</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} style={styles.input} placeholder="name@company.com" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Mobile Number *</label>
                                    <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} style={styles.input} placeholder="+91 9876543210" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Telephone Number</label>
                                    <input type="text" name="telephoneNumber" value={formData.telephoneNumber} onChange={handleChange} style={styles.input} placeholder="Landline (optional)" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Password *</label>
                                    <input type="password" name="password" value={formData.password} onChange={handleChange} style={styles.input} placeholder="Min. 8 characters" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Confirm Password *</label>
                                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} style={styles.input} placeholder="Confirm Password" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div style={styles.fadeContainer}>
                            <h3 style={styles.sectionTitle}>Company Details</h3>
                            <div style={styles.grid}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Company Name *</label>
                                    <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} style={styles.input} placeholder="Your Company Name" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Company Size</label>
                                    <select name="companySize" value={formData.companySize} onChange={handleChange} style={styles.input}>
                                        <option value="">Select Size</option>
                                        <option value="1-10">1-10 Employees</option>
                                        <option value="11-50">11-50 Employees</option>
                                        <option value="51-200">51-200 Employees</option>
                                        <option value="201+">201+ Employees</option>
                                    </select>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Company Phone</label>
                                    <input type="text" name="companyPhoneNumber" value={formData.companyPhoneNumber} onChange={handleChange} style={styles.input} placeholder="Company Contact" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Building / Address Number</label>
                                    <input type="text" name="companyAddressNumber" value={formData.companyAddressNumber} onChange={handleChange} style={styles.input} placeholder="e.g. Block A, #102" />
                                </div>
                                <div style={{ ...styles.inputGroup, gridColumn: '1 / -1' }}>
                                    <label style={styles.label}>Full Street Address</label>
                                    <input type="text" name="companyAddress" value={formData.companyAddress} onChange={handleChange} style={styles.input} placeholder="Street Name, Area" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>State</label>
                                    <input type="text" name="state" value={formData.state} onChange={handleChange} style={styles.input} placeholder="State" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Pincode</label>
                                    <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} style={styles.input} placeholder="6-digit Pincode" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div style={styles.fadeContainer}>
                            <h3 style={styles.sectionTitle}>Legal & Bank Details</h3>
                            <div style={styles.grid}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>GST Number</label>
                                    <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} style={styles.input} placeholder="GSTIN" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>PAN Card Number</label>
                                    <input type="text" name="panCardNumber" value={formData.panCardNumber} onChange={handleChange} style={styles.input} placeholder="ABCDE1234F" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Account Holder Name</label>
                                    <input type="text" name="bankHolderName" value={formData.bankHolderName} onChange={handleChange} style={styles.input} placeholder="Name as per Bank" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Bank Name</label>
                                    <input type="text" name="bankName" value={formData.bankName} onChange={handleChange} style={styles.input} placeholder="e.g. HDFC Bank" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Account Number</label>
                                    <input type="text" name="bankAccountNumber" value={formData.bankAccountNumber} onChange={handleChange} style={styles.input} placeholder="A/C Number" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>IFSC Code</label>
                                    <input type="text" name="bankIFSCCode" value={formData.bankIFSCCode} onChange={handleChange} style={styles.input} placeholder="IFSC Code" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div style={styles.buttonGroup}>
                    {step > 1 && (
                        <button type="button" onClick={prevStep} style={styles.secondaryButton}>
                            Back
                        </button>
                    )}
                    {step < 3 ? (
                        <button type="button" onClick={nextStep} style={styles.primaryButton}>
                            Next Step
                        </button>
                    ) : (
                        <button type="button" onClick={handleRegister} style={{...styles.primaryButton, opacity: loading ? 0.7 : 1}} disabled={loading}>
                            {loading ? 'Registering...' : 'Complete Registration'}
                        </button>
                    )}
                </div>

                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        Already have an account? <Link to="/login" style={styles.link}>Sign In</Link>
                    </p>
                </div>
            </div>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');
                body { margin: 0; padding: 0; font-family: 'Sora', sans-serif; }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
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
        padding: '20px',
    },
    card: {
        width: '100%',
        maxWidth: '650px',
        padding: '40px',
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
    },
    header: {
        textAlign: 'center',
        marginBottom: '24px',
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
        fontSize: '1.75rem',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '8px',
        margin: '0',
    },
    subtitle: {
        fontSize: '1rem',
        color: '#64748b',
        margin: '0',
    },
    progressContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px',
        padding: '0 20px',
        position: 'relative',
    },
    progressStep: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        zIndex: 2,
        backgroundColor: 'white',
        padding: '0 10px',
    },
    stepActive: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#2563eb',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600',
        fontSize: '14px',
        border: '4px solid #eff6ff',
        boxSizing: 'content-box',
    },
    stepInactive: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: '#f1f5f9',
        color: '#94a3b8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600',
        fontSize: '14px',
        border: '4px solid white',
        boxSizing: 'content-box',
    },
    stepTextActive: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#1e293b',
    },
    stepTextInactive: {
        fontSize: '12px',
        fontWeight: '500',
        color: '#94a3b8',
    },
    progressLine: {
        flex: 1,
        height: '2px',
        margin: '0 -20px 20px -20px',
        zIndex: 1,
        transition: 'background-color 0.3s',
    },
    formContainer: {
        minHeight: '380px',
    },
    fadeContainer: {
        animation: 'fadeIn 0.3s ease-in-out',
    },
    sectionTitle: {
        fontSize: '1.1rem',
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: '20px',
        borderLeft: '4px solid #2563eb',
        paddingLeft: '12px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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
        borderRadius: '10px',
        outline: 'none',
        transition: 'all 0.2s',
        backgroundColor: 'white',
        color: '#0f172a',
        fontFamily: 'inherit',
    },
    buttonGroup: {
        display: 'flex',
        gap: '16px',
        marginTop: '32px',
    },
    primaryButton: {
        flex: 1,
        padding: '14px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
        transition: 'all 0.2s',
    },
    secondaryButton: {
        flex: 1,
        padding: '14px',
        backgroundColor: '#f1f5f9',
        color: '#475569',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    errorText: {
        color: '#dc2626',
        fontSize: '0.875rem',
        backgroundColor: '#fef2f2',
        padding: '12px',
        borderRadius: '8px',
        borderLeft: '4px solid #dc2626',
        marginBottom: '16px',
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

export default Register;

