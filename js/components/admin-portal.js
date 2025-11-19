// ============================================
// The Golden Hues - Admin Portal Components
// Administrative dashboard and management
// ============================================
function AdminPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'overview', name: 'Overview', icon: 'home' },
        { id: 'customers', name: 'Customers', icon: 'users' },
        { id: 'bookings', name: 'Bookings', icon: 'calendar' },
        { id: 'events', name: 'Events', icon: 'music' },
        { id: 'finance', name: 'Finance', icon: 'dollar' },
        { id: 'inventory', name: 'Inventory', icon: 'package' },
        { id: 'staff', name: 'Staff', icon: 'users' },
        { id: 'analytics', name: 'Analytics', icon: 'chart' },
        { id: 'settings', name: 'Settings', icon: 'settings' }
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
                    
                    <div className="text-sm text-gray-500 mb-4">Admin Portal</div>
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
                                        ? 'bg-blue-100 text-blue-900' 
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
                        className="fixed bottom-4 right-4 bg-blue-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'overview' && <AdminOverview isMobile={isMobile} />}
                    {activeTab === 'customers' && <AdminCustomers isMobile={isMobile} />}
                    {activeTab === 'bookings' && <AdminBookings isMobile={isMobile} />}
                    {activeTab === 'events' && <AdminEvents isMobile={isMobile} />}
                    {activeTab === 'finance' && <AdminFinance isMobile={isMobile} />}
                    {activeTab === 'inventory' && <AdminInventory isMobile={isMobile} />}
                    {activeTab === 'staff' && <AdminStaff isMobile={isMobile} />}
                    {activeTab === 'analytics' && <AdminAnalytics isMobile={isMobile} />}
                    {activeTab === 'settings' && <AdminSettings isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}
function AdminOverview({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Admin Dashboard</h1>
            
            {/* Top Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard 
                    title="Today's Revenue" 
                    value={`₹${SAMPLE_DATA.stats.todayRevenue.toLocaleString()}`} 
                    subtitle="↑ 12%" 
                    icon="dollar" 
                />
                <StatCard 
                    title="Week Bookings" 
                    value={SAMPLE_DATA.stats.weekBookings} 
                    subtitle="↑ 8%" 
                    icon="calendar" 
                />
                <StatCard 
                    title="New Members" 
                    value={SAMPLE_DATA.stats.monthMembers} 
                    subtitle="↑ 23%" 
                    icon="users" 
                />
                <StatCard 
                    title="Active Users" 
                    value={SAMPLE_DATA.stats.activeUsers} 
                    subtitle="Capacity: 80" 
                    icon="users" 
                />
            </div>
            
            {/* Two Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {/* Live Space Occupancy */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Live Space Occupancy</h3>
                    <div className="space-y-2">
                        <div className="p-3 bg-red-50 rounded-lg flex items-center justify-between">
                            <span className="font-medium text-sm md:text-base">Pod 1</span>
                            <span className="text-xs md:text-sm text-red-600 font-semibold">OCCUPIED</span>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg flex items-center justify-between">
                            <span className="font-medium text-sm md:text-base">Pod 2</span>
                            <span className="text-xs md:text-sm text-green-600 font-semibold">AVAILABLE</span>
                        </div>
                        <div className="p-3 bg-red-50 rounded-lg flex items-center justify-between">
                            <span className="font-medium text-sm md:text-base">Room A</span>
                            <span className="text-xs md:text-sm text-red-600 font-semibold">OCCUPIED</span>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg flex items-center justify-between">
                            <span className="font-medium text-sm md:text-base">Room B</span>
                            <span className="text-xs md:text-sm text-green-600 font-semibold">AVAILABLE</span>
                        </div>
                    </div>
                </div>
                
                {/* Pending Actions */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Pending Actions</h3>
                    <div className="space-y-3">
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                            <div className="text-xs md:text-sm font-semibold text-amber-800">⚠️ 3 Booking Requests</div>
                            <button className="text-amber-600 text-xs hover:underline mt-1">Review Now</button>
                        </div>
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <div className="text-xs md:text-sm font-semibold text-red-800">⚠️ 5 Pending Refunds</div>
                            <button className="text-red-600 text-xs hover:underline mt-1">Process</button>
                        </div>
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="text-xs md:text-sm font-semibold text-green-800">✅ 12 Completed Tasks</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// CUSTOMERS TAB
// ============================================
function AdminCustomers({ isMobile }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterTier, setFilterTier] = useState('all');

    const customers = [
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@email.com', tier: 'Rasik', points: 2450, spent: 10450, lastVisit: 'Nov 15', status: 'Active' },
        { id: 2, name: 'Priya Sharma', email: 'priya@email.com', tier: 'Kalakar', points: 5230, spent: 28900, lastVisit: 'Nov 18', status: 'Active' },
        { id: 3, name: 'Amit Sengupta', email: 'amit@email.com', tier: 'Shrotā', points: 890, spent: 4200, lastVisit: 'Nov 10', status: 'Active' },
        { id: 4, name: 'Sneha Das', email: 'sneha@email.com', tier: 'Guru', points: 12450, spent: 52000, lastVisit: 'Nov 19', status: 'VIP' },
        { id: 5, name: 'Rahul Chatterjee', email: 'rahul@email.com', tier: 'Rasik', points: 3100, spent: 14500, lastVisit: 'Nov 17', status: 'Active' },
        { id: 6, name: 'Anjali Roy', email: 'anjali@email.com', tier: 'Shrotā', points: 450, spent: 2100, lastVisit: 'Nov 5', status: 'Inactive' },
        { id: 7, name: 'Vikram Bose', email: 'vikram@email.com', tier: 'Kalakar', points: 6780, spent: 31200, lastVisit: 'Nov 18', status: 'Active' },
        { id: 8, name: 'Meera Ghosh', email: 'meera@email.com', tier: 'Legend', points: 25000, spent: 105000, lastVisit: 'Nov 19', status: 'VIP' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Customer Management</h1>
                <button className="bg-blue-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    + Add Customer
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Customers" value="1,247" subtitle="↑ 156 this month" icon="users" isMobile={isMobile} />
                <StatCard title="Active" value="1,089" subtitle="87%" icon="trending" isMobile={isMobile} />
                <StatCard title="VIP Tier" value="42" subtitle="Guru & Legend" icon="star" isMobile={isMobile} />
                <StatCard title="New Today" value="12" subtitle="Registered" icon="award" isMobile={isMobile} />
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
                    <input
                        type="text"
                        placeholder="Search by name, email, or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                    />
                    <select 
                        value={filterTier} 
                        onChange={(e) => setFilterTier(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                    >
                        <option value="all">All Tiers</option>
                        <option value="Shrotā">Shrotā</option>
                        <option value="Rasik">Rasik</option>
                        <option value="Kalakar">Kalakar</option>
                        <option value="Guru">Guru</option>
                        <option value="Legend">Legend</option>
                    </select>
                    <button className="bg-gray-100 text-gray-700 px-4 md:px-6 py-2 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Customer Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Tier</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Points</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Total Spent</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Visit</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {customers.map(customer => (
                                <tr key={customer.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="font-medium text-gray-900 text-sm md:text-base">{customer.name}</div>
                                        <div className="text-xs md:text-sm text-gray-500">{customer.email}</div>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                            {customer.tier}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">{customer.points.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-900">₹{customer.spent.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-600">{customer.lastVisit}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            customer.status === 'VIP' ? 'bg-purple-100 text-purple-800' :
                                            customer.status === 'Active' ? 'bg-green-100 text-green-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {customer.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-blue-600 hover:text-blue-800 text-xs md:text-sm">View</button>
                                            <button className="text-gray-600 hover:text-gray-800 text-xs md:text-sm">Edit</button>
                                            <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Message</button>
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

// ============================================
// BOOKINGS TAB
// ============================================
function AdminBookings({ isMobile }) {
    const bookings = [
        { id: 1, customer: 'Rajesh Kumar', space: 'Pod 2', date: 'Nov 20', time: '3:00 PM', duration: '2 hrs', status: 'Confirmed', amount: 400 },
        { id: 2, customer: 'Priya Sharma', space: 'Room A', date: 'Nov 21', time: '10:00 AM', duration: '4 hrs', status: 'Confirmed', amount: 1200 },
        { id: 3, customer: 'Amit Sengupta', space: 'Performance Zone', date: 'Nov 22', time: '7:00 PM', duration: '3 hrs', status: 'Pending', amount: 4500 },
        { id: 4, customer: 'Sneha Das', space: 'Pod 1', date: 'Nov 19', time: '2:00 PM', duration: '3 hrs', status: 'In Progress', amount: 600 },
        { id: 5, customer: 'Rahul Chatterjee', space: 'Room B', date: 'Nov 23', time: '11:00 AM', duration: '2 hrs', status: 'Confirmed', amount: 800 },
        { id: 6, customer: 'Vikram Bose', space: 'Performance Zone', date: 'Nov 25', time: '8:00 PM', duration: '4 hrs', status: 'Confirmed', amount: 6000 }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Booking Management</h1>
                <button className="bg-blue-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    + Manual Booking
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Today's Bookings" value="12" subtitle="8 confirmed" icon="calendar" isMobile={isMobile} />
                <StatCard title="This Week" value="47" subtitle="↑ 15%" icon="trending" isMobile={isMobile} />
                <StatCard title="Revenue" value="₹18,500" subtitle="From bookings" icon="dollar" isMobile={isMobile} />
                <StatCard title="Utilization" value="76%" subtitle="Avg this week" icon="chart" isMobile={isMobile} />
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Spaces</option>
                        <option>Meeting Pods</option>
                        <option>Meeting Rooms</option>
                        <option>Performance Zone</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Statuses</option>
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                    </select>
                    <input
                        type="date"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                    />
                    <button className="bg-gray-100 text-gray-700 px-4 md:px-6 py-2 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                        View Calendar
                    </button>
                </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">ID</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Space</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Duration</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {bookings.map(booking => (
                                <tr key={booking.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">#{booking.id}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-900">{booking.customer}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-900">{booking.space}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="text-sm md:text-base font-medium text-gray-900">{booking.date}</div>
                                        <div className="text-xs md:text-sm text-gray-500">{booking.time}</div>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-600">{booking.duration}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">₹{booking.amount}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            booking.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-blue-600 hover:text-blue-800 text-xs md:text-sm">View</button>
                                            <button className="text-gray-600 hover:text-gray-800 text-xs md:text-sm">Edit</button>
                                            <button className="text-red-600 hover:text-red-800 text-xs md:text-sm">Cancel</button>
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

// ============================================
// EVENTS TAB
// ============================================
function AdminEvents({ isMobile }) {
    const events = [
        { id: 1, name: 'Sudhin Dasgupta Tribute Night', type: 'Performance', date: 'Nov 22', time: '7:00 PM', capacity: 80, registered: 62, status: 'Upcoming', revenue: 31000 },
        { id: 2, name: 'Open Mic Friday', type: 'Performance', date: 'Nov 23', time: '8:00 PM', capacity: 60, registered: 45, status: 'Upcoming', revenue: 0 },
        { id: 3, name: 'Bengal Art Exhibition', type: 'Exhibition', date: 'Nov 18-25', time: 'All Day', capacity: 200, registered: 156, status: 'Active', revenue: 0 },
        { id: 4, name: 'Coffee Tasting Workshop', type: 'Workshop', date: 'Nov 26', time: '3:00 PM', capacity: 25, registered: 23, status: 'Upcoming', revenue: 11500 },
        { id: 5, name: 'Golden Era Film Screening', type: 'Screening', date: 'Nov 27', time: '6:00 PM', capacity: 80, registered: 71, status: 'Upcoming', revenue: 14200 },
        { id: 6, name: 'Rabindra Sangeet Evening', type: 'Performance', date: 'Nov 15', time: '7:00 PM', capacity: 80, registered: 80, status: 'Completed', revenue: 40000 }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Event Management</h1>
                <button className="bg-blue-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    + Create Event
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="This Month" value="18" subtitle="Total events" icon="music" isMobile={isMobile} />
                <StatCard title="Upcoming" value="12" subtitle="Next 30 days" icon="calendar" isMobile={isMobile} />
                <StatCard title="Avg Attendance" value="72%" subtitle="Capacity filled" icon="users" isMobile={isMobile} />
                <StatCard title="Revenue" value="₹96,700" subtitle="From tickets" icon="dollar" isMobile={isMobile} />
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Types</option>
                        <option>Performance</option>
                        <option>Workshop</option>
                        <option>Exhibition</option>
                        <option>Screening</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Status</option>
                        <option>Upcoming</option>
                        <option>Active</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                    </select>
                    <button className="bg-gray-100 text-gray-700 px-4 md:px-6 py-2 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                        View Calendar
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-4 md:px-6 py-2 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                        Export Report
                    </button>
                </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {events.map(event => (
                    <div key={event.id} className="bg-white rounded-xl p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">{event.name}</h3>
                                <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                    event.type === 'Performance' ? 'bg-purple-100 text-purple-800' :
                                    event.type === 'Workshop' ? 'bg-blue-100 text-blue-800' :
                                    event.type === 'Exhibition' ? 'bg-pink-100 text-pink-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                    {event.type}
                                </span>
                            </div>
                            <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                event.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                                event.status === 'Active' ? 'bg-green-100 text-green-800' :
                                event.status === 'Completed' ? 'bg-gray-100 text-gray-800' :
                                'bg-red-100 text-red-800'
                            }`}>
                                {event.status}
                            </span>
                        </div>
                        
                        <div className="space-y-2 mb-4 text-sm md:text-base">
                            <div className="flex items-center text-gray-600">
                                <span className="mr-2">📅</span>
                                <span>{event.date} at {event.time}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                                <span className="mr-2">👥</span>
                                <span>{event.registered} / {event.capacity} registered</span>
                                <span className="ml-2 text-xs text-gray-500">({Math.round(event.registered/event.capacity*100)}% full)</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                                <span className="mr-2">💰</span>
                                <span>Revenue: ₹{event.revenue.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-3 border-t border-gray-200">
                            <button className="flex-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 font-medium text-xs md:text-sm">
                                View Details
                            </button>
                            <button className="flex-1 bg-gray-50 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 font-medium text-xs md:text-sm">
                                Attendees
                            </button>
                            <button className="bg-gray-50 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 text-xs md:text-sm">
                                Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ============================================
// FINANCE TAB
// ============================================
function AdminFinance({ isMobile }) {
    const transactions = [
        { id: 1, date: 'Nov 19, 3:45 PM', customer: 'Rajesh Kumar', amount: 450, type: 'Cafe Sale', method: 'Card', status: 'Success' },
        { id: 2, date: 'Nov 19, 2:30 PM', customer: 'Priya Sharma', amount: 1200, type: 'Booking', method: 'UPI', status: 'Success' },
        { id: 3, date: 'Nov 19, 1:15 PM', customer: 'Amit Sengupta', amount: 300, type: 'Cafe Sale', method: 'Cash', status: 'Success' },
        { id: 4, date: 'Nov 19, 12:00 PM', customer: 'Sneha Das', amount: 4500, type: 'Event Ticket', method: 'Card', status: 'Success' },
        { id: 5, date: 'Nov 19, 11:20 AM', customer: 'Rahul Chatterjee', amount: 180, type: 'Cafe Sale', method: 'Points', status: 'Success' },
        { id: 6, date: 'Nov 19, 10:45 AM', customer: 'Vikram Bose', amount: 850, type: 'Cafe Sale', method: 'Wallet', status: 'Success' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Financial Dashboard</h1>

            {/* Revenue Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Today" value="₹24,500" subtitle="↑ ₹2,100" icon="dollar" isMobile={isMobile} />
                <StatCard title="This Week" value="₹1,42,300" subtitle="↑ 12%" icon="trending" isMobile={isMobile} />
                <StatCard title="This Month" value="₹5,67,800" subtitle="↑ 18%" icon="chart" isMobile={isMobile} />
                <StatCard title="This Year" value="₹48,92,000" subtitle="Target: 60L" icon="award" isMobile={isMobile} />
            </div>

            {/* Revenue Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Revenue Sources (This Month)</h3>
                    <div className="space-y-3 md:space-y-4">
                        {[
                            { source: 'Cafe Sales', amount: 389000, percentage: 69, color: 'bg-amber-500' },
                            { source: 'Space Bookings', amount: 98500, percentage: 17, color: 'bg-blue-500' },
                            { source: 'Events', amount: 62300, percentage: 11, color: 'bg-purple-500' },
                            { source: 'Memberships', amount: 18000, percentage: 3, color: 'bg-green-500' }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div className="flex items-center justify-between mb-1 md:mb-2">
                                    <span className="text-sm md:text-base font-medium text-gray-700">{item.source}</span>
                                    <span className="text-sm md:text-base font-semibold text-gray-900">₹{item.amount.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                                </div>
                                <div className="text-xs md:text-sm text-gray-500 mt-1">{item.percentage}% of total</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Payment Methods (This Month)</h3>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                        {[
                            { method: 'Card', count: 1247, amount: 342000, icon: '💳' },
                            { method: 'UPI', count: 892, amount: 178000, icon: '📱' },
                            { method: 'Cash', count: 456, amount: 89000, icon: '💵' },
                            { method: 'Wallet', count: 234, amount: 56000, icon: '👛' }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-lg p-3 md:p-4">
                                <div className="text-2xl md:text-3xl mb-2">{item.icon}</div>
                                <div className="text-xs md:text-sm text-gray-500 mb-1">{item.method}</div>
                                <div className="text-base md:text-lg font-semibold text-gray-900 mb-1">₹{(item.amount/1000).toFixed(0)}k</div>
                                <div className="text-xs text-gray-500">{item.count} transactions</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-semibold">Recent Transactions</h3>
                    <button className="bg-gray-100 text-gray-700 px-3 md:px-4 py-2 rounded-lg hover:bg-gray-200 font-medium text-xs md:text-sm">
                        Export Report
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Method</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {transactions.map(txn => (
                                <tr key={txn.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{txn.date}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-gray-900">{txn.customer}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{txn.type}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">₹{txn.amount}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{txn.method}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            {txn.status}
                                        </span>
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

// ============================================
// INVENTORY TAB
// ============================================
function AdminInventory({ isMobile }) {
    const inventory = [
        { id: 1, item: 'Arabica Coffee Beans', category: 'Coffee', stock: 45, unit: 'kg', reorderLevel: 20, status: 'In Stock' },
        { id: 2, item: 'Robusta Coffee Beans', category: 'Coffee', stock: 32, unit: 'kg', reorderLevel: 20, status: 'In Stock' },
        { id: 3, item: 'Assam Tea', category: 'Tea', stock: 12, unit: 'kg', reorderLevel: 15, status: 'Low Stock' },
        { id: 4, item: 'Darjeeling Tea', category: 'Tea', stock: 8, unit: 'kg', reorderLevel: 10, status: 'Low Stock' },
        { id: 5, item: 'Whole Milk', category: 'Dairy', stock: 80, unit: 'L', reorderLevel: 50, status: 'In Stock' },
        { id: 6, item: 'Almond Milk', category: 'Dairy', stock: 25, unit: 'L', reorderLevel: 20, status: 'In Stock' },
        { id: 7, item: 'Sugar', category: 'Supplies', stock: 35, unit: 'kg', reorderLevel: 25, status: 'In Stock' },
        { id: 8, item: 'Cinnamon Powder', category: 'Spices', stock: 2, unit: 'kg', reorderLevel: 5, status: 'Out of Stock' },
        { id: 9, item: 'Cardamom', category: 'Spices', stock: 1.5, unit: 'kg', reorderLevel: 2, status: 'Low Stock' },
        { id: 10, item: 'Paper Cups (Small)', category: 'Equipment', stock: 450, unit: 'pcs', reorderLevel: 500, status: 'Low Stock' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Inventory Management</h1>
                <button className="bg-blue-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    + Add Item
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Items" value="247" subtitle="Tracked items" icon="package" isMobile={isMobile} />
                <StatCard title="Low Stock" value="18" subtitle="Need reorder" icon="trending" isMobile={isMobile} />
                <StatCard title="Out of Stock" value="3" subtitle="Urgent" icon="alert" isMobile={isMobile} />
                <StatCard title="Inventory Value" value="₹2.4L" subtitle="Current stock" icon="dollar" isMobile={isMobile} />
            </div>

            {/* Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">🚨</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-red-800">3 Items Out of Stock</div>
                            <button className="text-xs md:text-sm text-red-600 hover:underline">View Items</button>
                        </div>
                    </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">⚠️</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-amber-800">18 Items Low Stock</div>
                            <button className="text-xs md:text-sm text-amber-600 hover:underline">Reorder Now</button>
                        </div>
                    </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">📦</span>
                        <div>
                            <div className="text-sm md:text-base font-semibold text-blue-800">5 Deliveries Expected</div>
                            <button className="text-xs md:text-sm text-blue-600 hover:underline">Track Orders</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
                    <input
                        type="text"
                        placeholder="Search items..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                    />
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Categories</option>
                        <option>Coffee</option>
                        <option>Tea</option>
                        <option>Dairy</option>
                        <option>Supplies</option>
                        <option>Spices</option>
                        <option>Equipment</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Status</option>
                        <option>In Stock</option>
                        <option>Low Stock</option>
                        <option>Out of Stock</option>
                    </select>
                </div>
            </div>

            {/* Inventory Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Item</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stock</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Unit</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Reorder Level</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {inventory.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">{item.item}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{item.category}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">{item.stock}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{item.unit}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{item.reorderLevel}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            item.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                                            item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-blue-600 hover:text-blue-800 text-xs md:text-sm">Edit</button>
                                            <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Reorder</button>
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

// ============================================
// STAFF TAB
// ============================================
function AdminStaff({ isMobile }) {
    const staff = [
        { id: 1, name: 'Ravi Sharma', role: 'Manager', shift: '9 AM - 6 PM', status: 'On Duty', contact: '9876543210', attendance: '96%' },
        { id: 2, name: 'Anita Das', role: 'Barista', shift: '10 AM - 7 PM', status: 'On Duty', contact: '9876543211', attendance: '92%' },
        { id: 3, name: 'Suresh Pal', role: 'Chef', shift: '8 AM - 5 PM', status: 'On Break', contact: '9876543212', attendance: '98%' },
        { id: 4, name: 'Meera Sen', role: 'Barista', shift: '2 PM - 11 PM', status: 'Off Duty', contact: '9876543213', attendance: '94%' },
        { id: 5, name: 'Arun Kumar', role: 'Waiter', shift: '11 AM - 8 PM', status: 'On Duty', contact: '9876543214', attendance: '89%' },
        { id: 6, name: 'Priya Roy', role: 'Waiter', shift: '5 PM - 2 AM', status: 'Off Duty', contact: '9876543215', attendance: '91%' },
        { id: 7, name: 'Vikram Bose', role: 'Cashier', shift: '10 AM - 7 PM', status: 'On Duty', contact: '9876543216', attendance: '97%' },
        { id: 8, name: 'Sonia Ghosh', role: 'Cleaner', shift: '6 AM - 3 PM', status: 'Off Duty', contact: '9876543217', attendance: '95%' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Staff Management</h1>
                <button className="bg-blue-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    + Add Staff Member
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Staff" value="24" subtitle="Active members" icon="users" isMobile={isMobile} />
                <StatCard title="On Duty" value="12" subtitle="Currently" icon="clock" isMobile={isMobile} />
                <StatCard title="Scheduled Today" value="18" subtitle="Total shifts" icon="calendar" isMobile={isMobile} />
                <StatCard title="Avg Attendance" value="94%" subtitle="This month" icon="trending" isMobile={isMobile} />
            </div>

            {/* Staff Schedule Today */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Today's Schedule</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 md:p-4">
                        <div className="text-base md:text-lg font-semibold text-green-800 mb-1">12</div>
                        <div className="text-xs md:text-sm text-green-700">On Duty</div>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 md:p-4">
                        <div className="text-base md:text-lg font-semibold text-yellow-800 mb-1">2</div>
                        <div className="text-xs md:text-sm text-yellow-700">On Break</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4">
                        <div className="text-base md:text-lg font-semibold text-gray-800 mb-1">6</div>
                        <div className="text-xs md:text-sm text-gray-700">Off Duty</div>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 md:p-4">
                        <div className="text-base md:text-lg font-semibold text-red-800 mb-1">1</div>
                        <div className="text-xs md:text-sm text-red-700">Absent</div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
                    <input
                        type="text"
                        placeholder="Search staff..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                    />
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Roles</option>
                        <option>Manager</option>
                        <option>Barista</option>
                        <option>Chef</option>
                        <option>Waiter</option>
                        <option>Cashier</option>
                        <option>Cleaner</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base">
                        <option>All Status</option>
                        <option>On Duty</option>
                        <option>On Break</option>
                        <option>Off Duty</option>
                    </select>
                    <button className="bg-gray-100 text-gray-700 px-4 md:px-6 py-2 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">
                        View Schedule
                    </button>
                </div>
            </div>

            {/* Staff Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Shift Today</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Attendance</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {staff.map(member => (
                                <tr key={member.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium text-gray-900">{member.name}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {member.role}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{member.shift}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            member.status === 'On Duty' ? 'bg-green-100 text-green-800' :
                                            member.status === 'On Break' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{member.contact}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm font-medium text-gray-900">{member.attendance}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-blue-600 hover:text-blue-800 text-xs md:text-sm">View</button>
                                            <button className="text-gray-600 hover:text-gray-800 text-xs md:text-sm">Edit</button>
                                            <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Message</button>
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

// ============================================
// ANALYTICS TAB
// ============================================
function AdminAnalytics({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Analytics Dashboard</h1>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Avg Daily Customers" value="145" subtitle="↑ 12% vs last month" icon="users" isMobile={isMobile} />
                <StatCard title="Avg Ticket Size" value="₹168" subtitle="↑ ₹15" icon="dollar" isMobile={isMobile} />
                <StatCard title="Retention Rate" value="78%" subtitle="Returning customers" icon="trending" isMobile={isMobile} />
                <StatCard title="Satisfaction" value="4.6/5" subtitle="From 342 reviews" icon="star" isMobile={isMobile} />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Peak Hours (This Week)</h3>
                    <div className="space-y-3 md:space-y-4">
                        {[
                            { time: '8 AM - 10 AM', customers: 85, percentage: 70 },
                            { time: '12 PM - 2 PM', customers: 120, percentage: 100 },
                            { time: '4 PM - 6 PM', customers: 95, percentage: 79 },
                            { time: '7 PM - 9 PM', customers: 110, percentage: 92 }
                        ].map((slot, idx) => (
                            <div key={idx}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm md:text-base font-medium text-gray-700">{slot.time}</span>
                                    <span className="text-sm md:text-base font-semibold text-gray-900">{slot.customers} customers</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 md:h-3">
                                    <div className="bg-blue-500 h-2 md:h-3 rounded-full" style={{ width: `${slot.percentage}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Busiest Days (This Month)</h3>
                    <div className="grid grid-cols-7 gap-1 md:gap-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                            const heights = [65, 70, 75, 80, 90, 100, 85];
                            return (
                                <div key={idx} className="text-center">
                                    <div className="h-24 md:h-32 flex items-end justify-center mb-1 md:mb-2">
                                        <div 
                                            className={`w-full ${idx === 5 ? 'bg-amber-500' : 'bg-blue-500'} rounded-t`} 
                                            style={{ height: `${heights[idx]}%` }}
                                        ></div>
                                    </div>
                                    <div className="text-xs md:text-sm text-gray-600">{day}</div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-4 text-xs md:text-sm text-gray-500 text-center">Saturday is the busiest day</div>
                </div>
            </div>

            {/* Popular Items */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Top Selling Items</h3>
                    <div className="space-y-3 md:space-y-4">
                        {[
                            { item: 'Ei Poth Jodi Espresso', sold: 1247, revenue: 186750, emoji: '☕' },
                            { item: 'Hemanta Brishti Cold Brew', sold: 892, revenue: 138140, emoji: '🥤' },
                            { item: 'Madhur Dhwani Latte', sold: 756, revenue: 113400, emoji: '☕' },
                            { item: 'Golden Era Cheesecake', sold: 534, revenue: 96120, emoji: '🍰' },
                            { item: 'Rabindra Rosogolla', sold: 423, revenue: 42300, emoji: '🍡' }
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 md:p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-2 md:space-x-3">
                                    <span className="text-lg md:text-2xl">{item.emoji}</span>
                                    <div>
                                        <div className="text-sm md:text-base font-medium text-gray-900">{item.item}</div>
                                        <div className="text-xs md:text-sm text-gray-500">{item.sold} sold</div>
                                    </div>
                                </div>
                                <div className="text-sm md:text-base font-semibold text-gray-900">₹{(item.revenue/1000).toFixed(1)}k</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Loyalty Program Stats</h3>
                    <div className="space-y-4 md:space-y-6">
                        <div>
                            <div className="text-xs md:text-sm text-gray-500 mb-2">Tier Distribution</div>
                            <div className="space-y-2 md:space-y-3">
                                {[
                                    { tier: 'Shrotā', count: 782, color: 'bg-gray-500' },
                                    { tier: 'Rasik', count: 342, color: 'bg-amber-500' },
                                    { tier: 'Kalakar', count: 89, color: 'bg-purple-500' },
                                    { tier: 'Guru', count: 28, color: 'bg-blue-500' },
                                    { tier: 'Legend', count: 6, color: 'bg-red-500' }
                                ].map((tier, idx) => (
                                    <div key={idx} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2 md:space-x-3 flex-1">
                                            <div className={`w-2 md:w-3 h-2 md:h-3 rounded-full ${tier.color}`}></div>
                                            <span className="text-xs md:text-sm text-gray-700">{tier.tier}</span>
                                        </div>
                                        <span className="text-xs md:text-sm font-semibold text-gray-900">{tier.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <div className="text-xs md:text-sm text-gray-500 mb-2">Points Activity</div>
                            <div className="grid grid-cols-2 gap-3 md:gap-4">
                                <div className="bg-green-50 rounded-lg p-2 md:p-3">
                                    <div className="text-base md:text-lg font-semibold text-green-800">124,567</div>
                                    <div className="text-xs text-green-700">Points Earned</div>
                                </div>
                                <div className="bg-red-50 rounded-lg p-2 md:p-3">
                                    <div className="text-base md:text-lg font-semibold text-red-800">89,234</div>
                                    <div className="text-xs text-red-700">Points Redeemed</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Customer Demographics */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Customer Insights</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <div className="text-center p-3 md:p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                        <div className="text-2xl md:text-3xl mb-2">👥</div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">1,247</div>
                        <div className="text-xs md:text-sm text-gray-600">Total Members</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                        <div className="text-2xl md:text-3xl mb-2">🔄</div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">78%</div>
                        <div className="text-xs md:text-sm text-gray-600">Return Rate</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                        <div className="text-2xl md:text-3xl mb-2">📅</div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">3.2</div>
                        <div className="text-xs md:text-sm text-gray-600">Avg Visits/Week</div>
                    </div>
                    <div className="text-center p-3 md:p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
                        <div className="text-2xl md:text-3xl mb-2">💰</div>
                        <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">₹1,840</div>
                        <div className="text-xs md:text-sm text-gray-600">Lifetime Value</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// SETTINGS TAB
// ============================================
function AdminSettings({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">System Settings</h1>

            {/* Business Settings */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Business Information</h3>
                <div className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Business Name</label>
                            <input
                                type="text"
                                defaultValue="The Golden Hues - Sudhin"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                            <input
                                type="email"
                                defaultValue="info@thegoldenhues.com"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                defaultValue="+91 98765 43210"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Business Hours</label>
                            <input
                                type="text"
                                defaultValue="8:00 AM - 11:00 PM (Daily)"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Address</label>
                        <textarea
                            rows={2}
                            defaultValue="123, Park Street, Kolkata - 700016, West Bengal, India"
                            className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                        ></textarea>
                    </div>
                </div>
            </div>

            {/* System Settings */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">System Preferences</h3>
                <div className="space-y-4 md:space-y-6">
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                        <div>
                            <div className="text-sm md:text-base font-medium text-gray-900">Email Notifications</div>
                            <div className="text-xs md:text-sm text-gray-500">Receive alerts for bookings and orders</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                        <div>
                            <div className="text-sm md:text-base font-medium text-gray-900">SMS Alerts</div>
                            <div className="text-xs md:text-sm text-gray-500">Get text messages for urgent updates</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-200">
                        <div>
                            <div className="text-sm md:text-base font-medium text-gray-900">Auto-Backup</div>
                            <div className="text-xs md:text-sm text-gray-500">Automatic daily data backup at 2 AM</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <div>
                            <div className="text-sm md:text-base font-medium text-gray-900">Data Retention</div>
                            <div className="text-xs md:text-sm text-gray-500">Keep transaction data for compliance</div>
                        </div>
                        <select className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-xs md:text-sm">
                            <option>1 Year</option>
                            <option>2 Years</option>
                            <option selected>3 Years</option>
                            <option>5 Years</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Loyalty Program Configuration */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Loyalty Program Settings</h3>
                <div className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Points per Rupee</label>
                            <input
                                type="number"
                                defaultValue="1"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Check-in Points</label>
                            <input
                                type="number"
                                defaultValue="10"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Rasik Tier (₹)</label>
                            <input
                                type="number"
                                defaultValue="10000"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Kalakar Tier (₹)</label>
                            <input
                                type="number"
                                defaultValue="25000"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Guru Tier (₹)</label>
                            <input
                                type="number"
                                defaultValue="50000"
                                className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm md:text-base"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* User Management */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                    <h3 className="text-lg md:text-xl font-semibold">Admin Users</h3>
                    <button className="bg-blue-500 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-blue-600 font-medium text-xs md:text-sm">
                        + Add Admin
                    </button>
                </div>
                <div className="space-y-3">
                    {[
                        { name: 'Rajesh Kumar', email: 'rajesh@goldenhues.com', role: 'Super Admin', status: 'Active' },
                        { name: 'Priya Sharma', email: 'priya@goldenhues.com', role: 'Manager', status: 'Active' },
                        { name: 'Amit Sengupta', email: 'amit@goldenhues.com', role: 'Staff Admin', status: 'Active' }
                    ].map((admin, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-3 bg-gray-50 rounded-lg space-y-2 md:space-y-0">
                            <div>
                                <div className="text-sm md:text-base font-medium text-gray-900">{admin.name}</div>
                                <div className="text-xs md:text-sm text-gray-500">{admin.email}</div>
                            </div>
                            <div className="flex items-center space-x-2 md:space-x-4">
                                <span className="inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {admin.role}
                                </span>
                                <button className="text-blue-600 hover:text-blue-800 text-xs md:text-sm">Edit</button>
                                <button className="text-red-600 hover:text-red-800 text-xs md:text-sm">Remove</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end space-x-3 md:space-x-4">
                <button className="px-4 md:px-6 py-2 md:py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium text-sm md:text-base">
                    Cancel
                </button>
                <button className="px-4 md:px-6 py-2 md:py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium text-sm md:text-base">
                    Save Changes
                </button>
            </div>
        </div>
    );
}

