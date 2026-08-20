import React, { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ScanBarcode, History, Package, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';

const BarcodeScanner = () => {
    const [scannedData, setScannedData] = useState(null);
    const [recentScans, setRecentScans] = useState([]);
    const [isScanning, setIsScanning] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, scanning, success, error
    const scannerRef = useRef(null);

    useEffect(() => {
        // Fetch recent scans from backend
        fetchRecentScans();

        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(err => console.error("Failed to clear scanner", err));
            }
        };
    }, []);

    const fetchRecentScans = async () => {
        try {
            const authStr = localStorage.getItem('admin_auth');
            const token = authStr ? JSON.parse(authStr).token : '';
            const response = await fetch('http://localhost:8001/api/barcode/', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setRecentScans(data);
            }
        } catch (error) {
            console.error("Error fetching scans:", error);
        }
    };

    const startScanner = () => {
        setIsScanning(true);
        setStatus('scanning');
        
        // Timeout to ensure the element is in the DOM
        setTimeout(() => {
            const scanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: { width: 250, height: 250 } },
                /* verbose= */ false
            );

            scanner.render(onScanSuccess, onScanFailure);
            scannerRef.current = scanner;
        }, 100);
    };

    const onScanSuccess = async (decodedText, decodedResult) => {
        console.log(`Scan result: ${decodedText}`, decodedResult);
        setScannedData(decodedText);
        setStatus('success');
        
        // Stop scanning after success
        if (scannerRef.current) {
            scannerRef.current.clear();
            setIsScanning(false);
        }

        // Save scan to backend
        try {
            const authStr = localStorage.getItem('admin_auth');
            const token = authStr ? JSON.parse(authStr).token : '';
            const response = await fetch('http://localhost:8001/api/barcode/', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    barcode: decodedText,
                    type: decodedResult.format.formatName || 'UNKNOWN',
                    source: 'WEB_DASHBOARD'
                })
            });

            if (response.ok) {
                fetchRecentScans();
            }
        } catch (error) {
            console.error("Error saving scan:", error);
        }
    };

    const onScanFailure = (error) => {
        // This callback is called every time a frame is processed and no barcode is found
        // console.warn(`Code scan error = ${error}`);
    };

    const resetScanner = () => {
        setScannedData(null);
        setStatus('idle');
        if (scannerRef.current) {
            scannerRef.current.clear().catch(() => {});
        }
        setIsScanning(false);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* SCANNER VIEW */}
                <div className="glass-card flex flex-col items-center justify-center min-h-[450px]">
                    <h3 className="text-xl font-black mb-8 flex items-center gap-3 self-start">
                        <ScanBarcode size={24} className="text-indigo-400" />
                        Live Scanner
                    </h3>

                    {!isScanning && status === 'idle' && (
                        <div className="flex flex-col items-center gap-6 py-12">
                            <div className="w-32 h-32 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                                <ScanBarcode size={64} />
                            </div>
                            <div className="text-center">
                                <h4 className="text-lg font-bold mb-2">Ready to Scan?</h4>
                                <p className="text-sm text-gray-500 max-w-[250px]">Position the barcode clearly within the camera frame for instant recognition.</p>
                            </div>
                            <button 
                                onClick={startScanner}
                                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all shadow-lg shadow-indigo-500/20"
                            >
                                START CAMERA
                            </button>
                        </div>
                    )}

                    {isScanning && (
                        <div className="w-full max-w-[500px] overflow-hidden rounded-3xl border border-white/5 bg-black/40">
                            <div id="reader"></div>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="flex flex-col items-center gap-6 py-12">
                            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-500/20 animate-pulse">
                                <CheckCircle2 size={48} />
                            </div>
                            <div className="text-center">
                                <h4 className="text-xl font-black mb-1">Scan Complete</h4>
                                <p className="text-indigo-400 font-mono text-lg">{scannedData}</p>
                            </div>
                            <div className="flex gap-4">
                                <button 
                                    onClick={resetScanner}
                                    className="px-6 py-2 bg-gray-800 text-white font-bold rounded-xl transition-all border border-gray-700"
                                >
                                    DONE
                                </button>
                                <button 
                                    onClick={startScanner}
                                    className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl transition-all flex items-center gap-2"
                                >
                                    <RotateCcw size={18} /> SCAN AGAIN
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* HISTORY PANEL */}
                <div className="glass-card">
                    <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                        <History size={24} className="text-purple-400" />
                        Recent Scans
                    </h3>

                    <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                        {recentScans.length > 0 ? (
                            recentScans.map((scan, i) => (
                                <div key={scan.id || i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                                            <Package size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm tracking-tight">{scan.barcode}</p>
                                            <p className="text-[10px] text-gray-500 uppercase font-black">{scan.type || 'Standard Barcode'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-gray-500 font-bold">
                                            {scan.scanned_at ? new Date(scan.scanned_at).toLocaleTimeString() : 'Just now'}
                                        </p>
                                        <span className="text-[9px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-black">SYNCED</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                                <AlertCircle size={32} className="mb-4 opacity-20" />
                                <p className="text-sm font-bold opacity-30">No scans recorded yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* QUICK TIPS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                    <h5 className="text-xs font-black uppercase text-indigo-400 mb-2">Pro Tip #1</h5>
                    <p className="text-sm text-gray-400">Ensure good lighting. Avoid shadows falling directly on the barcode for faster recognition.</p>
                </div>
                <div className="p-6 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
                    <h5 className="text-xs font-black uppercase text-purple-400 mb-2">Pro Tip #2</h5>
                    <p className="text-sm text-gray-400">Keep the camera steady. The scanner works best when the barcode is centered and parallel.</p>
                </div>
                <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                    <h5 className="text-xs font-black uppercase text-emerald-400 mb-2">Cloud Sync</h5>
                    <p className="text-sm text-gray-400">All scans are instantly synced to the cloud and visible across all connected dashboards.</p>
                </div>
            </div>
        </div>
    );
};

export default BarcodeScanner;
