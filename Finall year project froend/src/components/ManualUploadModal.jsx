import React, { useState } from 'react';

const ManualUploadModal = ({ isOpen, onClose, defaultModule = 'Sales', onSuccess }) => {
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

    const initInventoryState = {
        productCode: '', productName: '', skuId: '', quantity: 1, 
        purchasePrice: 0, sellingPrice: 0, category: 'General', region: 'Local'
    };

    const initFinanceState = { type: 'expense', category: 'Operational', amount: 0, description: '', transactionDate: new Date().toISOString().split('T')[0] };
    const initCustomerState = { customerName: '', phone: '', email: '', address: '' };

    const [salesData, setSalesData] = useState(initSalesState);
    const [inventoryData, setInventoryData] = useState(initInventoryState);
    const [financeData, setFinanceData] = useState(initFinanceState);
    const [customerData, setCustomerData] = useState(initCustomerState);

    const [customersList, setCustomersList] = useState([]);
    const [inventoryList, setInventoryList] = useState([]);

    React.useEffect(() => {
        if (isOpen && module === 'Sales') {
            const fetchDependencies = async () => {
                try {
                    const authStr = localStorage.getItem('admin_auth');
                    const token = authStr ? JSON.parse(authStr).token : '';
                    const headers = { 'Authorization': `Bearer ${token}` };
                    
                    const custRes = await fetch('http://localhost:8001/api/customers/', { headers });
                    if (custRes.ok) setCustomersList(await custRes.json());
                    
                    const invRes = await fetch('http://localhost:8001/api/inventory/', { headers });
                    if (invRes.ok) setInventoryList(await invRes.json());
                } catch (e) {
                    console.error("Error fetching dependencies:", e);
                }
            };
            fetchDependencies();
        }
    }, [isOpen, module]);

    if (!isOpen) return null;

    const handleSalesChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        if (name === 'inventoryId' && value) {
            const selectedItem = inventoryList.find(i => i._id === value);
            if (selectedItem) {
                setSalesData(prev => ({
                    ...prev,
                    [name]: value,
                    productName: selectedItem.productName,
                    productCode: selectedItem.productCode,
                    skuId: selectedItem.skuId,
                    costPrice: selectedItem.purchasePrice,
                    sellingPrice: selectedItem.sellingPrice,
                }));
                return;
            }
        }
        
        setSalesData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleInventoryChange = (e) => {
        setInventoryData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFinanceChange = (e) => {
        setFinanceData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleCustomerChange = (e) => {
        setCustomerData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const authStr = localStorage.getItem('admin_auth');
            const token = authStr ? JSON.parse(authStr).token : '';
            const headers = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };
            
            let endpoint = '';
            let payload = {};

            if (module === 'Sales') {
                endpoint = 'http://localhost:8001/api/sales/';
                payload = {
                    ...salesData,
                    quantitySold: Number(salesData.quantitySold) || 1,
                    costPriceAtSale: Number(salesData.costPrice) || 0,
                    sellingPriceAtSale: Number(salesData.sellingPrice) || 0,
                    discount: Number(salesData.discount) || 0,
                    sgst: Number(salesData.sgst) || 0,
                    cgst: Number(salesData.cgst) || 0,
                    totalAmount: (Number(salesData.sellingPrice) || 0) * (Number(salesData.quantitySold) || 1),
                    initialAmount: Number(salesData.initialAmount) || 0,
                    monthlyDue: Number(salesData.monthlyDue) || 0,
                };
            } else if (module === 'Inventory') {
                endpoint = 'http://localhost:8001/api/inventory/';
                payload = {
                    ...inventoryData,
                    quantity: Number(inventoryData.quantity) || 1,
                    purchasePrice: Number(inventoryData.purchasePrice) || 0,
                    sellingPrice: Number(inventoryData.sellingPrice) || 0
                };
            } else if (module === 'Finance') {
                endpoint = 'http://localhost:8001/api/finance/';
                payload = {
                    ...financeData,
                    amount: Number(financeData.amount) || 0,
                    transactionDate: new Date(financeData.transactionDate).toISOString()
                };
            } else if (module === 'Customer') {
                endpoint = 'http://localhost:8001/api/customers/';
                payload = customerData;
            }

            const response = await fetch(endpoint, {
                method: 'POST',
                headers,
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errInfo = await response.json();
                throw new Error(errInfo.detail || `${module} Submission Failed.`);
            }

            alert(`Manual ${module} Data Submitted Successfully!`);
            
            // Reset respective state
            if (module === 'Sales') setSalesData(initSalesState);
            if (module === 'Inventory') setInventoryData(initInventoryState);
            if (module === 'Finance') setFinanceData(initFinanceState);
            if (module === 'Customer') setCustomerData(initCustomerState);

            if (onSuccess) onSuccess();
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

                    <div style={styles.scrollBlock}>
                        {module === 'Sales' && (
                            <>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Sale Transaction Variables</h3>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Select Customer</label>
                                        <select name="customerId" style={styles.input} required value={salesData.customerId} onChange={handleSalesChange}>
                                            <option value="">-- Choose Customer --</option>
                                            {customersList.map(c => <option key={c._id} value={c._id}>{c.customerName}</option>)}
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Select Inventory Item</label>
                                        <select name="inventoryId" style={styles.input} required value={salesData.inventoryId} onChange={handleSalesChange}>
                                            <option value="">-- Choose Inventory Item --</option>
                                            {inventoryList.map(i => <option key={i._id} value={i._id}>{i.productName} (Stock: {i.quantity})</option>)}
                                        </select>
                                    </div>
                                </div>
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
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Discount (%)</label>
                                        <input name="discount" type="number" style={styles.input} value={salesData.discount} onChange={handleSalesChange} />
                                    </div>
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
                                </div>
                            </>
                        )}

                        {module === 'Inventory' && (
                            <>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Inventory Asset Logging</h3>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Product Name</label>
                                        <input name="productName" type="text" style={styles.input} required value={inventoryData.productName} onChange={handleInventoryChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Product Code</label>
                                        <input name="productCode" type="text" style={styles.input} required value={inventoryData.productCode} onChange={handleInventoryChange} />
                                    </div>
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>SKU ID</label>
                                        <input name="skuId" type="text" style={styles.input} required value={inventoryData.skuId} onChange={handleInventoryChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Category</label>
                                        <input name="category" type="text" style={styles.input} value={inventoryData.category} onChange={handleInventoryChange} />
                                    </div>
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Quantity</label>
                                        <input name="quantity" type="number" style={styles.input} required value={inventoryData.quantity} onChange={handleInventoryChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Purchase Price</label>
                                        <input name="purchasePrice" type="number" style={styles.input} required value={inventoryData.purchasePrice} onChange={handleInventoryChange} />
                                    </div>
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Selling Price</label>
                                        <input name="sellingPrice" type="number" style={styles.input} required value={inventoryData.sellingPrice} onChange={handleInventoryChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Region</label>
                                        <input name="region" type="text" style={styles.input} value={inventoryData.region} onChange={handleInventoryChange} />
                                    </div>
                                </div>
                            </>
                        )}

                        {module === 'Finance' && (
                            <>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Financial Transaction</h3>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Type</label>
                                        <select name="type" style={styles.input} value={financeData.type} onChange={handleFinanceChange}>
                                            <option value="income">Income</option>
                                            <option value="expense">Expense</option>
                                            <option value="asset">Asset</option>
                                            <option value="liability">Liability</option>
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Category</label>
                                        <input name="category" type="text" style={styles.input} required value={financeData.category} onChange={handleFinanceChange} />
                                    </div>
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Amount</label>
                                        <input name="amount" type="number" style={styles.input} required value={financeData.amount} onChange={handleFinanceChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Date</label>
                                        <input name="transactionDate" type="date" style={styles.input} required value={financeData.transactionDate} onChange={handleFinanceChange} />
                                    </div>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Description</label>
                                    <textarea name="description" rows="2" style={styles.input} value={financeData.description} onChange={handleFinanceChange} />
                                </div>
                            </>
                        )}

                        {module === 'Customer' && (
                            <>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#0f172a' }}>Customer Profile Creation</h3>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Customer Name</label>
                                    <input name="customerName" type="text" style={styles.input} required value={customerData.customerName} onChange={handleCustomerChange} />
                                </div>
                                <div style={styles.row}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Phone</label>
                                        <input name="phone" type="text" style={styles.input} required value={customerData.phone} onChange={handleCustomerChange} />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Email</label>
                                        <input name="email" type="email" style={styles.input} value={customerData.email} onChange={handleCustomerChange} />
                                    </div>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label style={styles.label}>Address</label>
                                    <textarea name="address" rows="2" style={styles.input} value={customerData.address} onChange={handleCustomerChange} />
                                </div>
                            </>
                        )}
                    </div>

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
