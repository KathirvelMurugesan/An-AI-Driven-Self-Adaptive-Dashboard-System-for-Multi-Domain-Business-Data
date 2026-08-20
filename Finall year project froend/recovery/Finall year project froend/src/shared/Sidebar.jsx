import React, { useState, useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
    TrendingUp,
    Package,
    Users,
    DollarSign,
    LayoutDashboard,
    UploadCloud,
    Loader2
} from 'lucide-react'

const Sidebar = () => {
    const menuItems = [
        { name: 'Sales', path: '/sales', icon: <TrendingUp size={20} /> },
        { name: 'Inventory', path: '/inventory', icon: <Package size={20} /> },
        { name: 'Customer Insights', path: '/customer', icon: <Users size={20} /> },
        { name: 'Financial', path: '/financial', icon: <DollarSign size={20} /> },
    ]

    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef(null)
    const navigate = useNavigate()

    const handleUploadClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        setIsUploading(true)

        const formData = new FormData()
        formData.append('file', file)

        try {
            const response = await fetch('http://localhost:8000/upload', {
                method: 'POST',
                body: formData,
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.detail || 'Upload failed')
            }

            const data = await response.json()
            console.log('Upload success:', data)

            // Redirect based on domain
            if (data.domain) {
                navigate(`/${data.domain.toLowerCase()}`)
            } else {
                alert('Uploaded successfully, but could not determine dashboard type.')
            }

        } catch (error) {
            console.error('Error uploading file:', error)
            alert(`Error uploading file: ${error.message}`)
        } finally {
            setIsUploading(false)
            // Reset input so the same file can be selected again
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    return (
        <aside className="w-64 bg-[#151F32] border-r border-[#1E293B] flex flex-col h-screen sticky top-0 font-outfit">
            <div className="p-6 flex items-center gap-3">
                <div className="bg-indigo-500 p-2 rounded-lg">
                    <LayoutDashboard size={24} className="text-white" />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-white">KK Enterprises</h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              ${isActive
                                ? 'bg-indigo-500/10 text-indigo-400 font-semibold border-l-4 border-indigo-500'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}
            `}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="px-4 pb-4">
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".csv,.xlsx,.xls"
                    className="hidden"
                />
                <button
                    onClick={handleUploadClick}
                    disabled={isUploading}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isUploading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <UploadCloud size={18} />
                            <span>Upload Dataset</span>
                        </>
                    )}
                </button>
            </div>

            <div className="p-4 border-t border-[#1E293B]">
                <div className="bg-slate-800/50 p-4 rounded-xl">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Logged in as</p>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">Katherine</p>
                            <p className="text-xs text-slate-400 truncate">Admin Access</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
