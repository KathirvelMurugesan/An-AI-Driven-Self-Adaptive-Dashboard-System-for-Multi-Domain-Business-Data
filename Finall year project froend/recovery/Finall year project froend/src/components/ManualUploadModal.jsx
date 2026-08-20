import React, { useState } from 'react';

const ManualUploadModal = ({ isOpen, onClose, defaultModule = 'Sales' }) => {
    // Dynamic Selection State
    const [module, setModule] = useState(defaultModule);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Update state when defaultModule changes (like when clicking a different card)
    React.useEffect(() => {
        if(isOpen) setModule(defaultModule);
    }, [isOpen, defaultModule]);

    // Baseline Form Models
    const initSalesState = {
        productCode: '', productName: '', skuId: '', quantitySold: 1, 
        costPrice: '', sellingPrice: '', discount: 0, sgst: 0, cgst: 0,
        paymentMethod: 'Cash', isEmi: false, initialAmount: 0, 
        monthlyDue: 0, customerId: '', inventoryId: ''
    };

    const initGenericState = { title: '', date: '', amount: '', description: '' };

    const [salesData, setSalesData] = useState(initSalesState);
    const [genericData, setGenericData] = useState(initGenericState);

    if (!isOpen) return null;

    const handleSalesChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSalesData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleGenericChange = (e) => {
        setGenericData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            if (module === 'Sales') {
                // Ensure correct payloads matching SaleCreate Schema
                const payload = {
                    ...salesData,
                    quantitySold: Number(salesData.quantitySold) || 1,
                    costPriceAtSale: Number(salesData.costPrice) || 0, // Map from old terminology if needed vs new format
                    sellingPriceAtSale: Number(salesData.sellingPrice) || 0,
                    discount: Number(salesData.discount) || 0,
                    sgst: Number(salesData.sgst) || 0,
                    cgst: Number(salesData.cgst) || 0,
                    totalAmount: (Number(salesData.sellingPrice) || 0) * (Number(salesData.quantitySold) || 1), // rudimentary total calc
                    initialAmount: Number(salesData.initialAmount) || 0,
                    monthlyDue: Number(salesData.monthlyDue) || 0,
                };
                
                // Get Auth Token
                const authStr = localStorage.getItem('admin_auth');
                const token = authStr ? JSON.parse(authStr).token : '';

                const response = await fetch('http://localhost:8000/api/sales/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errInfo = await response.json();
                    throw new Error(errInfo.detail || "Sale Submission Failed.");
                }

                alert('Manual Sale Submitted Successfully!');
                setSalesData(initSalesState);
            } else {
                // Generic placeholder for Inventory, Finance, Customer
                alert(`Manual Data Entry for ${module} Submitted Successfully! (Placeholder Route)`);
                setGenericData(initGenericState);
            }
            onClose();
        } catch (error) {
            alert(`Error: ${error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Data Entry Target</h2>
                    <button style={styles.closeBtn} onClick={onClose} disabled={isSubmitting}>&times;</button>
                </div>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Target Module Pipeline</label>
                        <select style={styles.input} value={module} onChange={(e) => setModule(e.target.value)}>
                            <option value="Sales">Sales Ledger</option>
                            <option value="Inventory">Inventory Sync</option>
                            <option value="Finance">Financial Ops</option>
                            <option value="Customer">Customer Log</option>
                        </select>
                    </div>

                    <div style={styles.formSeparator} />

                    {module === 'Sales' ? (
                        <div style={styles.scrollBlock}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Sale Transaction Variables</h3>
                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Product Name</label>
                                    <input name="productName" type="text" style={styles.input} required value={salesData.productName} onChange={handleSalesChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Product Code</label>
                                    <input name="productCode" type="text" style={styles.input} required value={salesData.productCode} onChange={handleSalesChange} />
                                </div>
                            </div>
                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>SKU ID</label>
                                    <input name="skuId" type="text" style={styles.input} required value={salesData.skuId} onChange={handleSalesChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Quantity Sold</label>
                                    <input name="quantitySold" type="number" style={styles.input} required min="1" value={salesData.quantitySold} onChange={handleSalesChange} />
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Selling Price</label>
                                    <input name="sellingPrice" type="number" style={styles.input} required value={salesData.sellingPrice} onChange={handleSalesChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Cost Price</label>
                                    <input name="costPrice" type="number" style={styles.input} required value={salesData.costPrice} onChange={handleSalesChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Discount (%)</label>
                                    <input name="discount" type="number" style={styles.input} value={salesData.discount} onChange={handleSalesChange} />
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>SGST</label>
                                    <input name="sgst" type="number" style={styles.input} value={salesData.sgst} onChange={handleSalesChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>CGST</label>
                                    <input name="cgst" type="number" style={styles.input} value={salesData.cgst} onChange={handleSalesChange} />
                                </div>
                            </div>

                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Payment Method</label>
                                    <select name="paymentMethod" style={styles.input} value={salesData.paymentMethod} onChange={handleSalesChange}>
                                        <option value="Cash">Cash</option>
                                        <option value="UPI">UPI</option>
                                        <option value="Card">Card</option>
                                        <option value="Bank Transfer">Bank Transfer</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Is EMI Active?</label>
                                    <div style={{ display: 'flex', alignItems: 'center', height: '100%', paddingLeft: 8 }}>
                                        <input name="isEmi" type="checkbox" checked={salesData.isEmi} onChange={handleSalesChange} style={{ transform: 'scale(1.2)' }} />
                                    </div>
                                </div>
                            </div>

                            {salesData.isEmi && (
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Initial Amount / Down</label>
                                        <input name="initialAmount" type="number" style={styles.input} value={salesData.initialAmount} onChange={handleSalesChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Monthly EMI Due</label>
                                        <input name="monthlyDue" type="number" style={styles.input} value={salesData.monthlyDue} onChange={handleSalesChange} />
                                    </div>
                                </div>
                            )}

                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Linked Customer ID (Optional Paste)</label>
                                    <input name="customerId" type="text" style={styles.input} value={salesData.customerId} onChange={handleSalesChange} placeholder="e.g. 64b9..." />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Linked Inventory ID (Optional Paste)</label>
                                    <input name="inventoryId" type="text" style={styles.input} value={salesData.inventoryId} onChange={handleSalesChange} placeholder="e.g. 64b9..." />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={styles.scrollBlock}>
                            <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Generic Block Params</h3>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Title / Reference</label>
                                <input name="title" type="text" style={styles.input} required value={genericData.title} onChange={handleGenericChange} />
                            </div>
                            <div style={styles.row}>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Date</label>
                                    <input name="date" type="date" style={styles.input} required value={genericData.date} onChange={handleGenericChange} />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Amount / Value (Optional)</label>
                                    <input name="amount" type="number" style={styles.input} value={genericData.amount} onChange={handleGenericChange} />
                                </div>
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Description</label>
                                <textarea name="description" rows="3" style={styles.input} value={genericData.description} onChange={handleGenericChange} />
                            </div>
                        </div>
                    )}

                    <div style={styles.footer}>
                        <button type="button" style={styles.cancelBtn} onClick={onClose} disabled={isSubmitting}>Cancel</button>
                        <button type="submit" style={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? "Committing Line..." : "Commit Data"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const styles = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 },
    modal: { backgroundColor: 'white', borderRadius: '16px', padding: '24px 32px', width: '100%', maxWidth: '600px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', fontFamily: "'Sora', sans-serif" },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
    title: { margin: 0, fontSize: '1.25rem', color: '#0f172a' },
    closeBtn: { background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, minHeight: 0 },
    scrollBlock: { display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', paddingRight: '8px' },
    formSeparator: { height: '1px', backgroundColor: '#e2e8f0', margin: '4px 0' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
    row: { display: 'flex', gap: '16px' },
    label: { fontSize: '0.8rem', fontWeight: '600', color: '#334155', textTransform: 'uppercase' },
    input: { padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '0.9rem', fontFamily: 'inherit' },
    footer: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' },
    cancelBtn: { padding: '10px 16px', backgroundColor: 'transparent', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
    submitBtn: { padding: '10px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.2)' }
};

export default ManualUploadModal;
