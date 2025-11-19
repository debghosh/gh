// ============================================
// The Golden Hues - Partner Portal Components
// Supplier and partner management interface
// ============================================
function PartnerPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'dashboard', name: 'Dashboard', icon: 'home' },
        { id: 'orders', name: 'Orders & Supplies', icon: 'truck' },
        { id: 'invoices', name: 'Invoices', icon: 'dollar' },
        { id: 'contracts', name: 'Contracts', icon: 'contract' },
        { id: 'performance', name: 'Performance', icon: 'chart' },
        { id: 'communications', name: 'Communications', icon: 'message' },
        { id: 'opportunities', name: 'Opportunities', icon: 'star' },
        { id: 'profile', name: 'Profile', icon: 'user' }
    ];

    return (
        <div className="flex h-full relative">
            {/* Mobile Overlay */}
            {isMobile && sidebarOpen && (
                <div 
                    className="mobile-overlay active"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`sidebar w-64 bg-white border-r border-gray-200 overflow-y-auto ${isMobile && sidebarOpen ? 'active' : ''}`}>
                <div className="p-4 md:p-6">
                    {/* Mobile Close Button */}
                    {isMobile && (
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="mb-4 text-gray-600 hover:text-gray-900"
                        >
                            <Icon name="close" className="text-2xl" />
                        </button>
                    )}
                    
                    <div className="text-sm text-gray-500 mb-4">Partner Portal</div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    if (isMobile) setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors text-sm md:text-base ${
                                    activeTab === tab.id 
                                        ? 'bg-indigo-100 text-indigo-900' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <Icon name={tab.icon} />
                                <span className="font-medium">{tab.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                {/* Mobile Menu Button */}
                {isMobile && !sidebarOpen && (
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="fixed bottom-4 right-4 bg-indigo-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'dashboard' && <PartnerDashboard isMobile={isMobile} />}
                    {activeTab === 'orders' && <PartnerOrders isMobile={isMobile} />}
                    {activeTab === 'invoices' && <PartnerInvoices isMobile={isMobile} />}
                    {activeTab === 'contracts' && <PartnerContracts isMobile={isMobile} />}
                    {activeTab === 'performance' && <PartnerPerformance isMobile={isMobile} />}
                    {activeTab === 'communications' && <PartnerCommunications isMobile={isMobile} />}
                    {activeTab === 'opportunities' && <PartnerOpportunities isMobile={isMobile} />}
                    {activeTab === 'profile' && <PartnerProfile isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}

// Partner Dashboard - Responsive
function PartnerDashboard({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 space-y-2 md:space-y-0">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Welcome, Karnataka Coffee Suppliers! 🤝</h1>
                <div className="text-xs md:text-sm text-gray-600">Partner ID: PART-2025-042</div>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Orders (Month)" value="24" subtitle="↑ 15%" icon="truck" />
                <StatCard title="Outstanding Amount" value="₹45,200" subtitle="Due: Nov 30" icon="dollar" />
                <StatCard title="Active Products" value="12" subtitle="In catalog" icon="package" />
                <StatCard title="Partner Rating" value="4.8/5.0" subtitle="⭐⭐⭐⭐⭐" icon="star" />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                        <OrderRow 
                            orderId="ORD-1245" 
                            items="Coffee Beans (Arabica) - 10kg" 
                            amount="₹12,500" 
                            status="Delivered" 
                            date="Nov 15" 
                            statusColor="green" 
                            isMobile={isMobile}
                        />
                        <OrderRow 
                            orderId="ORD-1232" 
                            items="Coffee Beans (Robusta) - 5kg" 
                            amount="₹5,200" 
                            status="In Transit" 
                            date="Nov 16" 
                            statusColor="blue" 
                            isMobile={isMobile}
                        />
                        <OrderRow 
                            orderId="ORD-1228" 
                            items="Coffee Beans (Arabica) - 8kg" 
                            amount="₹10,000" 
                            status="Processing" 
                            date="Nov 17" 
                            statusColor="amber" 
                            isMobile={isMobile}
                        />
                        <OrderRow 
                            orderId="ORD-1220" 
                            items="Sample Pack - Mixed Beans" 
                            amount="₹2,500" 
                            status="Pending" 
                            date="Nov 17" 
                            statusColor="gray" 
                            isMobile={isMobile}
                        />
                    </div>
                    <button className="text-indigo-600 text-xs md:text-sm mt-4 hover:underline">View All Orders →</button>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-2 md:space-y-3">
                        <button className="w-full bg-indigo-600 text-white py-2 md:py-3 rounded-lg hover:bg-indigo-700 font-medium text-sm md:text-base">
                            Submit Invoice
                        </button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                            View Catalog
                        </button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                            Download Reports
                        </button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>

            {/* Pending Actions */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 md:p-6 mb-6 md:mb-8">
                <h3 className="font-semibold text-amber-900 mb-4 text-sm md:text-base">⚠️ Pending Actions (3)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                    <div className="p-3 md:p-4 bg-white rounded-lg">
                        <div className="text-xs md:text-sm font-semibold mb-1">Invoice Approval Needed</div>
                        <div className="text-xs text-gray-600 mb-2">Invoice #INV-789 - ₹12,500</div>
                        <button className="text-amber-600 text-xs hover:underline">Review Now →</button>
                    </div>
                    <div className="p-3 md:p-4 bg-white rounded-lg">
                        <div className="text-xs md:text-sm font-semibold mb-1">Contract Renewal</div>
                        <div className="text-xs text-gray-600 mb-2">Expires: Dec 31, 2025</div>
                        <button className="text-amber-600 text-xs hover:underline">Review Contract →</button>
                    </div>
                    <div className="p-3 md:p-4 bg-white rounded-lg">
                        <div className="text-xs md:text-sm font-semibold mb-1">Quality Feedback</div>
                        <div className="text-xs text-gray-600 mb-2">Recent order feedback available</div>
                        <button className="text-amber-600 text-xs hover:underline">View Feedback →</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Order Row Component - Responsive
function OrderRow({ orderId, items, amount, status, date, statusColor, isMobile }) {
    const statusColors = {
        green: 'bg-green-50 text-green-700',
        blue: 'bg-blue-50 text-blue-700',
        amber: 'bg-amber-50 text-amber-700',
        gray: 'bg-gray-100 text-gray-600'
    };

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between p-3 bg-gray-50 rounded-lg space-y-2 md:space-y-0">
            <div className="flex-1">
                <div className="font-medium text-xs md:text-sm">{orderId}</div>
                <div className="text-xs text-gray-600 truncate">{items}</div>
                <div className="text-xs text-gray-500">{date}</div>
            </div>
            <div className="flex items-center justify-between md:justify-end md:space-x-4">
                <div className="font-semibold text-sm md:text-base">{amount}</div>
                <span className={`text-xs px-2 py-1 rounded ${statusColors[statusColor]}`}>
                    {status}
                </span>
            </div>
        </div>
    );
}

// Partner Orders - Responsive
function PartnerOrders({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 space-y-3 md:space-y-0">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Orders & Supplies</h1>
                <button className="bg-indigo-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-indigo-700 text-sm md:text-base">
                    Create New Order
                </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                <button className="px-3 md:px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs md:text-sm">All Orders</button>
                <button className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-xs md:text-sm">Pending</button>
                <button className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-xs md:text-sm">In Transit</button>
                <button className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-xs md:text-sm">Delivered</button>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-base md:text-lg font-semibold mb-4">Order History</h3>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                        <thead className="border-b border-gray-200">
                            <tr>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Order ID</th>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Items</th>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Date</th>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Amount</th>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Status</th>
                                <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100">
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">ORD-1245</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Arabica Beans 10kg</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Nov 15, 2025</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm font-semibold">₹12,500</td>
                                <td className="py-3 px-2 md:px-4">
                                    <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded">Delivered</span>
                                </td>
                                <td className="py-3 px-2 md:px-4">
                                    <button className="text-indigo-600 text-xs md:text-sm hover:underline">View</button>
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">ORD-1232</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Robusta Beans 5kg</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Nov 16, 2025</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm font-semibold">₹5,200</td>
                                <td className="py-3 px-2 md:px-4">
                                    <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded">In Transit</span>
                                </td>
                                <td className="py-3 px-2 md:px-4">
                                    <button className="text-indigo-600 text-xs md:text-sm hover:underline">Track</button>
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">ORD-1228</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Arabica Beans 8kg</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm">Nov 17, 2025</td>
                                <td className="py-3 px-2 md:px-4 text-xs md:text-sm font-semibold">₹10,000</td>
                                <td className="py-3 px-2 md:px-4">
                                    <span className="text-xs px-2 py-1 bg-amber-50 text-amber-700 rounded">Processing</span>
                                </td>
                                <td className="py-3 px-2 md:px-4">
                                    <button className="text-indigo-600 text-xs md:text-sm hover:underline">Update</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// Partner Invoices - Responsive
function PartnerInvoices({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 space-y-3 md:space-y-0">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Invoices & Payments</h1>
                <button className="bg-indigo-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-indigo-700 text-sm md:text-base">
                    Submit New Invoice
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Outstanding" value="₹45,200" subtitle="Due: Nov 30" icon="dollar" />
                <StatCard title="Paid (Month)" value="₹1,98,300" subtitle="24 invoices" icon="dollar" />
                <StatCard title="Pending Approval" value="2" subtitle="Review needed" icon="file" />
                <StatCard title="Avg Payment Time" value="12 days" subtitle="On schedule" icon="clock" />
            </div>

            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm text-center text-gray-500">
                <Icon name="dollar" className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-sm md:text-base">Invoice management interface would be displayed here</p>
                <p className="text-xs md:text-sm mt-2">Submit, track, and manage all invoices and payments</p>
            </div>
        </div>
    );
}

// Partner Contracts - Responsive
function PartnerContracts({ isMobile }) {
    const contracts = [
        { id: 1, name: 'Coffee Supply Agreement 2025', type: 'Supply', start: 'Jan 1, 2025', end: 'Dec 31, 2025', value: 480000, status: 'Active' },
        { id: 2, name: 'Tea Supply Contract', type: 'Supply', start: 'Jan 1, 2025', end: 'Dec 31, 2025', value: 180000, status: 'Active' },
        { id: 3, name: 'Service Level Agreement', type: 'Service', start: 'Jan 1, 2025', end: 'Dec 31, 2025', value: 120000, status: 'Active' },
        { id: 4, name: 'Partnership Agreement 2024', type: 'Supply', start: 'Jan 1, 2024', end: 'Dec 31, 2024', value: 450000, status: 'Expired' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Contracts & Agreements</h1>
                <button className="bg-indigo-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-indigo-600 font-medium text-sm md:text-base">
                    + Upload Contract
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Active" value="3" subtitle="Contracts" icon="contract" isMobile={isMobile} />
                <StatCard title="Expiring Soon" value="1" subtitle="Next 90 days" icon="clock" isMobile={isMobile} />
                <StatCard title="Total Value" value="₹7.8L" subtitle="Active contracts" icon="dollar" isMobile={isMobile} />
                <StatCard title="Compliance" value="100%" subtitle="All current" icon="award" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Contract Name</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Duration</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Value</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {contracts.map(contract => (
                                <tr key={contract.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">{contract.name}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className="inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {contract.type}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">
                                        {contract.start} - {contract.end}
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{contract.value.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            contract.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                            {contract.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-indigo-600 hover:text-indigo-800 text-xs md:text-sm">View</button>
                                            <button className="text-gray-600 hover:text-gray-800 text-xs md:text-sm">Download</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// Partner Performance - Responsive
function PartnerPerformance({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Performance Dashboard</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Success Rate" value="98%" subtitle="Deliveries" icon="chart" isMobile={isMobile} />
                <StatCard title="On-Time" value="96%" subtitle="Punctuality" icon="clock" isMobile={isMobile} />
                <StatCard title="Quality Score" value="4.9/5" subtitle="Avg rating" icon="star" isMobile={isMobile} />
                <StatCard title="Response Time" value="2.3 hrs" subtitle="Avg reply" icon="message" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Monthly Performance</h3>
                    <div className="space-y-3">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => {
                            const values = [95, 96, 97, 98, 98, 99];
                            return (
                                <div key={idx}>
                                    <div className="flex justify-between mb-1 text-sm">
                                        <span>{month}</span>
                                        <span className="font-semibold">{values[idx]}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${values[idx]}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Key Metrics</h3>
                    <div className="space-y-4">
                        {[
                            { metric: 'Total Deliveries', value: 342, target: 350 },
                            { metric: 'Successful Deliveries', value: 335, target: 342 },
                            { metric: 'On-Time Deliveries', value: 328, target: 335 },
                            { metric: 'Customer Satisfaction', value: 4.9, target: 5.0 }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between mb-2 text-sm">
                                    <span className="font-medium">{item.metric}</span>
                                    <span className="text-gray-600">{item.value} / {item.target}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(item.value/item.target)*100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Quality Feedback</h3>
                <div className="space-y-3">
                    {[
                        { category: 'Product Quality', rating: 5.0, reviews: 87 },
                        { category: 'Delivery Timeliness', rating: 4.8, reviews: 85 },
                        { category: 'Communication', rating: 4.9, reviews: 82 },
                        { category: 'Packaging', rating: 4.9, reviews: 84 }
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                                <div className="font-medium text-sm md:text-base">{item.category}</div>
                                <div className="text-xs text-gray-500">{item.reviews} reviews</div>
                            </div>
                            <div className="text-right">
                                <div className="text-lg font-bold text-indigo-600">{item.rating}</div>
                                <div className="text-xs text-gray-500">/ 5.0</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Partner Communications - Responsive
function PartnerCommunications({ isMobile }) {
    const messages = [
        { id: 1, from: 'Admin Team', subject: 'New Order Placed', date: 'Nov 19, 10:30 AM', status: 'unread', priority: 'high' },
        { id: 2, from: 'Operations', subject: 'Delivery Schedule Update', date: 'Nov 18, 3:15 PM', status: 'read', priority: 'normal' },
        { id: 3, from: 'Finance Team', subject: 'Payment Processed', date: 'Nov 17, 11:00 AM', status: 'read', priority: 'normal' },
        { id: 4, from: 'Quality Control', subject: 'Quality Report - October', date: 'Nov 15, 9:45 AM', status: 'read', priority: 'normal' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Communications</h1>
                <button className="bg-indigo-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-indigo-600 font-medium text-sm md:text-base">
                    + New Message
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Inbox" value="24" subtitle="Total messages" icon="message" isMobile={isMobile} />
                <StatCard title="Unread" value="3" subtitle="New" icon="star" isMobile={isMobile} />
                <StatCard title="Tickets" value="2" subtitle="Open support" icon="clock" isMobile={isMobile} />
                <StatCard title="Response" value="2.3 hrs" subtitle="Avg time" icon="trending" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">📢</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-blue-800">System Announcement</div>
                            <button className="text-xs md:text-sm text-blue-600 hover:underline">View Latest</button>
                        </div>
                    </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">✅</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-green-800">Order Confirmed</div>
                            <button className="text-xs md:text-sm text-green-600 hover:underline">View Details</button>
                        </div>
                    </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-yellow-800">Action Required</div>
                            <button className="text-xs md:text-sm text-yellow-600 hover:underline">Review Now</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                <div className="p-4 md:p-6 border-b">
                    <h3 className="text-lg md:text-xl font-semibold">Messages</h3>
                </div>
                <div className="divide-y divide-gray-200">
                    {messages.map(msg => (
                        <div key={msg.id} className={`p-4 md:p-6 hover:bg-gray-50 cursor-pointer ${msg.status === 'unread' ? 'bg-blue-50' : ''}`}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                        <span className="font-semibold text-sm md:text-base">{msg.from}</span>
                                        {msg.status === 'unread' && <span className="bg-blue-500 w-2 h-2 rounded-full"></span>}
                                        {msg.priority === 'high' && <span className="text-red-500 text-xs">⚠️ Urgent</span>}
                                    </div>
                                    <div className="text-sm md:text-base text-gray-900 mb-1">{msg.subject}</div>
                                    <div className="text-xs md:text-sm text-gray-500">{msg.date}</div>
                                </div>
                                <button className="text-indigo-600 hover:text-indigo-800 text-xs md:text-sm ml-4">Open</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Support Tickets</h3>
                <div className="space-y-3">
                    {[
                        { id: 'TKT-001', issue: 'Delivery delay inquiry', status: 'Open', created: 'Nov 18' },
                        { id: 'TKT-002', issue: 'Invoice discrepancy', status: 'In Progress', created: 'Nov 16' },
                        { id: 'TKT-003', issue: 'Product quality feedback', status: 'Resolved', created: 'Nov 12' }
                    ].map((ticket, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <div className="font-semibold text-sm md:text-base">{ticket.id}</div>
                                <div className="text-xs md:text-sm text-gray-600">{ticket.issue}</div>
                                <div className="text-xs text-gray-500">{ticket.created}</div>
                            </div>
                            <span className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                ticket.status === 'Open' ? 'bg-yellow-100 text-yellow-800' :
                                ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-green-100 text-green-800'
                            }`}>
                                {ticket.status}
                            </span>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 py-2 border-2 border-dashed rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600">
                    + Create New Ticket
                </button>
            </div>
        </div>
    );
}

// Partner Opportunities - Responsive
function PartnerOpportunities({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Business Opportunities</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                {/* Opportunity Cards */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border-2 border-indigo-200">
                    <div className="text-3xl mb-3">🌟</div>
                    <h3 className="text-base md:text-lg font-semibold mb-2">New Product Opportunity</h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-4">The Golden Hues is looking for premium tea suppliers for Q1 2026</p>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Posted: Nov 10</span>
                        <button className="text-indigo-600 text-xs md:text-sm font-semibold hover:underline">View Details →</button>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border-2 border-green-200">
                    <div className="text-3xl mb-3">🎯</div>
                    <h3 className="text-base md:text-lg font-semibold mb-2">Volume Discount Program</h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-4">Qualify for up to 15% discount on bulk orders over 50kg/month</p>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Active Program</span>
                        <button className="text-green-600 text-xs md:text-sm font-semibold hover:underline">Apply Now →</button>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border-2 border-amber-200">
                    <div className="text-3xl mb-3">📢</div>
                    <h3 className="text-base md:text-lg font-semibold mb-2">Co-Marketing Initiative</h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-4">Feature your brand in our Golden Era festival event in January</p>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Limited Spots</span>
                        <button className="text-amber-600 text-xs md:text-sm font-semibold hover:underline">Learn More →</button>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-base md:text-lg font-semibold mb-4">Past Opportunities You Participated In</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                            <div className="font-medium text-xs md:text-sm">Summer Menu Launch 2025</div>
                            <div className="text-xs text-gray-500">Status: Completed</div>
                        </div>
                        <span className="text-green-600 text-xs md:text-sm font-semibold">Success</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                            <div className="font-medium text-xs md:text-sm">Festival Supply Partnership</div>
                            <div className="text-xs text-gray-500">Status: Completed</div>
                        </div>
                        <span className="text-green-600 text-xs md:text-sm font-semibold">Success</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Partner Profile - Responsive
function PartnerProfile({ isMobile }) {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 space-y-3 md:space-y-0">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Partner Profile</h1>
                <button className="bg-indigo-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-indigo-700 text-sm md:text-base">
                    Edit Profile
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                {/* Company Info */}
                <div className="lg:col-span-2 bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Company Information</h2>
                    <div className="space-y-3 md:space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Company Name</div>
                                <div className="font-semibold text-sm md:text-base">Karnataka Coffee Suppliers</div>
                            </div>
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Partner ID</div>
                                <div className="font-semibold text-sm md:text-base">PART-2025-042</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Category</div>
                                <div className="font-semibold text-sm md:text-base">Food Supplier</div>
                            </div>
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Partnership Since</div>
                                <div className="font-semibold text-sm md:text-base">March 2025</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-xs md:text-sm text-gray-600 mb-1">Contact Person</div>
                            <div className="font-semibold text-sm md:text-base">Ramesh Kumar</div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Email</div>
                                <div className="font-semibold text-xs md:text-sm break-all">ramesh@karnatakacoffee.com</div>
                            </div>
                            <div>
                                <div className="text-xs md:text-sm text-gray-600 mb-1">Phone</div>
                                <div className="font-semibold text-sm md:text-base">+91-98XXX-XXXXX</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-xs md:text-sm text-gray-600 mb-1">Address</div>
                            <div className="font-semibold text-xs md:text-sm">123 Coffee Estate Road, Coorg, Karnataka - 571201</div>
                        </div>
                    </div>
                </div>

                {/* Partnership Status */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Partnership Status</h2>
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Icon name="star" className="w-8 h-8 md:w-10 md:h-10" />
                        </div>
                        <div className="text-xl md:text-2xl font-bold mb-1">Gold Partner</div>
                        <div className="text-xs md:text-sm text-gray-600">Tier 2 of 3</div>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-indigo-50 rounded-lg">
                            <div className="text-xs md:text-sm text-gray-600">Partner Rating</div>
                            <div className="text-xl md:text-2xl font-bold text-indigo-600">4.8/5.0</div>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-xs md:text-sm text-gray-600">Contract Status</div>
                            <div className="text-base md:text-lg font-bold text-green-600">Active</div>
                        </div>
                        <div className="p-3 bg-amber-50 rounded-lg">
                            <div className="text-xs md:text-sm text-gray-600">Renewal Due</div>
                            <div className="text-base md:text-lg font-bold">Dec 31, 2025</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Business Metrics */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h3 className="text-base md:text-lg font-semibold mb-4">Business Metrics (Lifetime)</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
                    <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl md:text-2xl font-bold mb-1">142</div>
                        <div className="text-xs md:text-sm text-gray-600">Total Orders</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl md:text-2xl font-bold mb-1">₹12.4L</div>
                        <div className="text-xs md:text-sm text-gray-600">Total Revenue</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl md:text-2xl font-bold mb-1">98%</div>
                        <div className="text-xs md:text-sm text-gray-600">Fulfillment Rate</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl md:text-2xl font-bold mb-1">92%</div>
                        <div className="text-xs md:text-sm text-gray-600">On-Time Delivery</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl md:text-2xl font-bold mb-1">4.8</div>
                        <div className="text-xs md:text-sm text-gray-600">Avg Rating</div>
                    </div>
                </div>
            </div>

            {/* Documents & Certifications */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-base md:text-lg font-semibold mb-4">Documents & Certifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div className="p-3 md:p-4 border border-gray-200 rounded-lg flex items-center justify-between">
                        <div>
                            <div className="font-medium text-xs md:text-sm">Partnership Agreement</div>
                            <div className="text-xs text-gray-500">Valid until Dec 31, 2025</div>
                        </div>
                        <button className="text-indigo-600 text-xs md:text-sm hover:underline">View</button>
                    </div>
                    <div className="p-3 md:p-4 border border-gray-200 rounded-lg flex items-center justify-between">
                        <div>
                            <div className="font-medium text-xs md:text-sm">FSSAI License</div>
                            <div className="text-xs text-gray-500">Valid until Jun 30, 2026</div>
                        </div>
                        <button className="text-indigo-600 text-xs md:text-sm hover:underline">View</button>
                    </div>
                    <div className="p-3 md:p-4 border border-gray-200 rounded-lg flex items-center justify-between">
                        <div>
                            <div className="font-medium text-xs md:text-sm">GST Certificate</div>
                            <div className="text-xs text-gray-500">GSTIN: 29XXXXX1234Z5</div>
                        </div>
                        <button className="text-indigo-600 text-xs md:text-sm hover:underline">View</button>
                    </div>
                    <div className="p-3 md:p-4 border border-gray-200 rounded-lg flex items-center justify-between">
                        <div>
                            <div className="font-medium text-xs md:text-sm">Quality Certificate</div>
                            <div className="text-xs text-gray-500">ISO 22000:2018</div>
                        </div>
                        <button className="text-indigo-600 text-xs md:text-sm hover:underline">View</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

