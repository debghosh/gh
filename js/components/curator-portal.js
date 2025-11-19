// ============================================
// The Golden Hues - Curator Portal Components
// Portal for art curators and exhibition managers
// ============================================

function CuratorPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'dashboard', name: 'Dashboard', icon: 'home' },
        { id: 'exhibitions', name: 'Exhibitions', icon: 'calendar' },
        { id: 'artists', name: 'Artists', icon: 'users' },
        { id: 'schedule', name: 'Schedule', icon: 'clock' },
        { id: 'sales', name: 'Sales', icon: 'dollar' },
        { id: 'gallery', name: 'Gallery', icon: 'image' },
        { id: 'applications', name: 'Applications', icon: 'file' },
        { id: 'profile', name: 'Profile', icon: 'user' }
    ];

    return (
        <div className="flex h-full relative">
            {isMobile && sidebarOpen && (
                <div className="mobile-overlay active" onClick={() => setSidebarOpen(false)} />
            )}

            <div className={`sidebar w-64 bg-white border-r border-gray-200 overflow-y-auto ${isMobile && sidebarOpen ? 'active' : ''}`}>
                <div className="p-4 md:p-6">
                    {isMobile && (
                        <button onClick={() => setSidebarOpen(false)} className="mb-4 text-gray-600">
                            <Icon name="close" className="text-2xl" />
                        </button>
                    )}
                    <div className="text-sm text-gray-500 mb-4">Curator Portal</div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    if (isMobile) setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg text-sm md:text-base ${
                                    activeTab === tab.id ? 'bg-pink-100 text-pink-900' : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <Icon name={tab.icon} />
                                <span className="font-medium">{tab.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-auto">
                {isMobile && !sidebarOpen && (
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="fixed bottom-4 right-4 bg-pink-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'dashboard' && <CuratorDashboard isMobile={isMobile} />}
                    {activeTab === 'exhibitions' && <CuratorExhibitions isMobile={isMobile} />}
                    {activeTab === 'artists' && <CuratorArtists isMobile={isMobile} />}
                    {activeTab === 'schedule' && <CuratorSchedule isMobile={isMobile} />}
                    {activeTab === 'sales' && <CuratorSales isMobile={isMobile} />}
                    {activeTab === 'gallery' && <CuratorGallery isMobile={isMobile} />}
                    {activeTab === 'applications' && <CuratorApplications isMobile={isMobile} />}
                    {activeTab === 'profile' && <CuratorProfile isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}

function CuratorDashboard({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Welcome, Sanjana! 🎨</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Active Shows" value="3" subtitle="Currently running" icon="image" isMobile={isMobile} />
                <StatCard title="Total Artists" value="24" subtitle="Registered" icon="users" isMobile={isMobile} />
                <StatCard title="Visitors" value="1,248" subtitle="This month" icon="trending" isMobile={isMobile} />
                <StatCard title="Sales" value="₹42,500" subtitle="This month" icon="dollar" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Current Exhibition</h3>
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl p-6 text-white mb-4">
                        <h4 className="text-xl font-bold mb-2">Bengal Art Collective</h4>
                        <p className="text-sm mb-3">Nov 15 - Dec 15, 2025</p>
                        <div className="flex items-center space-x-4 text-sm">
                            <span>📊 892 visitors</span>
                            <span>💰 ₹28,500 sales</span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm">Artworks displayed</span>
                            <span className="font-semibold">24 pieces</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm">Artists featured</span>
                            <span className="font-semibold">8 artists</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Upcoming Events</h3>
                    <div className="space-y-3">
                        {[
                            { event: 'Artist Talk with Priya Roy', date: 'Nov 25', time: '6:00 PM' },
                            { event: 'Opening Night - Photography', date: 'Dec 1', time: '7:00 PM' },
                            { event: 'Workshop: Modern Art', date: 'Dec 5', time: '3:00 PM' }
                        ].map((item, idx) => (
                            <div key={idx} className="p-3 bg-pink-50 rounded-lg">
                                <div className="font-semibold text-sm md:text-base mb-1">{item.event}</div>
                                <div className="text-xs text-gray-600">{item.date} at {item.time}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    {[
                        { activity: 'New application received from Vikram Bose', time: '2 hours ago', icon: '📝' },
                        { activity: 'Artwork sold: "Golden Sunset" by Meera S', time: '5 hours ago', icon: '💰' },
                        { activity: 'Exhibition approved: Contemporary Visions', time: 'Yesterday', icon: '✅' },
                        { activity: 'Artist profile updated: Anjali Roy', time: '2 days ago', icon: '👤' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                            <span className="text-2xl">{item.icon}</span>
                            <div className="flex-1">
                                <div className="text-sm md:text-base">{item.activity}</div>
                                <div className="text-xs text-gray-500">{item.time}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function CuratorExhibitions({ isMobile }) {
    const exhibitions = [
        { id: 1, title: 'Bengal Art Collective', artists: 8, duration: 'Nov 15 - Dec 15', visitors: 892, sales: 28500, status: 'Active' },
        { id: 2, title: 'Photography Showcase', artists: 5, duration: 'Dec 1 - Dec 31', visitors: 0, sales: 0, status: 'Upcoming' },
        { id: 3, title: 'Modern Sculptures', artists: 6, duration: 'Oct 15 - Nov 10', visitors: 1240, sales: 45000, status: 'Completed' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Exhibition Management</h1>
                <button className="bg-pink-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-pink-600 font-medium text-sm md:text-base">
                    + Schedule Exhibition
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Shows" value="18" subtitle="This year" icon="image" isMobile={isMobile} />
                <StatCard title="Active" value="3" subtitle="Running now" icon="trending" isMobile={isMobile} />
                <StatCard title="Upcoming" value="5" subtitle="Scheduled" icon="calendar" isMobile={isMobile} />
                <StatCard title="Total Sales" value="₹2.4L" subtitle="This year" icon="dollar" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {exhibitions.map(exhibition => (
                    <div key={exhibition.id} className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold mb-1">{exhibition.title}</h3>
                                <p className="text-xs md:text-sm text-gray-600">{exhibition.duration}</p>
                            </div>
                            <span className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                exhibition.status === 'Active' ? 'bg-green-100 text-green-800' :
                                exhibition.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {exhibition.status}
                            </span>
                        </div>
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Artists</span>
                                <span className="font-semibold">{exhibition.artists}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Visitors</span>
                                <span className="font-semibold">{exhibition.visitors.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Sales</span>
                                <span className="font-semibold">₹{exhibition.sales.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button className="flex-1 bg-pink-50 text-pink-700 py-2 rounded-lg hover:bg-pink-100 text-sm font-medium">View Details</button>
                            <button className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium">Edit</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function CuratorArtists({ isMobile }) {
    const artists = [
        { id: 1, name: 'Priya Roy', specialization: 'Oil Painting', exhibitions: 3, artworks: 12, sales: 45000, status: 'Active' },
        { id: 2, name: 'Vikram Bose', specialization: 'Photography', exhibitions: 2, artworks: 18, sales: 32000, status: 'Active' },
        { id: 3, name: 'Meera Sen', specialization: 'Sculpture', exhibitions: 4, artworks: 8, sales: 67000, status: 'Featured' },
        { id: 4, name: 'Anjali Roy', specialization: 'Digital Art', exhibitions: 1, artworks: 24, sales: 18500, status: 'Active' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Artist Directory</h1>
                <button className="bg-pink-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-pink-600 font-medium text-sm md:text-base">
                    + Add Artist
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Artists" value="24" subtitle="Registered" icon="users" isMobile={isMobile} />
                <StatCard title="Active" value="18" subtitle="Current" icon="trending" isMobile={isMobile} />
                <StatCard title="Featured" value="6" subtitle="This month" icon="star" isMobile={isMobile} />
                <StatCard title="Applications" value="8" subtitle="Pending" icon="file" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Artist</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Specialization</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Exhibitions</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Artworks</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Total Sales</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {artists.map(artist => (
                                <tr key={artist.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">{artist.name}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{artist.specialization}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{artist.exhibitions}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{artist.artworks}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{artist.sales.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            artist.status === 'Featured' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                                        }`}>
                                            {artist.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-pink-600 hover:text-pink-800 text-xs md:text-sm">View</button>
                                            <button className="text-gray-600 hover:text-gray-800 text-xs md:text-sm">Edit</button>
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

function CuratorSchedule({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Exhibition Schedule</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="This Month" value="3" subtitle="Exhibitions" icon="calendar" isMobile={isMobile} />
                <StatCard title="Next Month" value="2" subtitle="Scheduled" icon="clock" isMobile={isMobile} />
                <StatCard title="Space Used" value="85%" subtitle="Gallery wall" icon="trending" isMobile={isMobile} />
                <StatCard title="Events" value="8" subtitle="Planned" icon="star" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">This Month's Calendar</h3>
                <div className="space-y-3">
                    {[
                        { title: 'Bengal Art Collective', type: 'Exhibition', dates: 'Nov 15 - Dec 15', space: 'Main Gallery' },
                        { title: 'Artist Talk - Priya Roy', type: 'Event', dates: 'Nov 25, 6 PM', space: 'Performance Zone' },
                        { title: 'Workshop: Modern Techniques', type: 'Event', dates: 'Nov 28, 3 PM', space: 'Meeting Room' }
                    ].map((item, idx) => (
                        <div key={idx} className="p-4 bg-pink-50 border border-pink-200 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h4 className="font-semibold text-sm md:text-base">{item.title}</h4>
                                    <p className="text-xs text-gray-600">{item.dates}</p>
                                </div>
                                <span className="text-xs bg-pink-200 px-2 py-1 rounded">{item.type}</span>
                            </div>
                            <div className="text-xs text-gray-500">Space: {item.space}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Space Allocation</h3>
                    <div className="space-y-3">
                        {[
                            { space: 'Main Gallery Wall', status: 'Occupied', until: 'Dec 15' },
                            { space: 'Outdoor Display', status: 'Available', until: '-' },
                            { space: 'Corner Space', status: 'Occupied', until: 'Nov 30' }
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div className="font-medium text-sm md:text-base">{item.space}</div>
                                    {item.until !== '-' && <div className="text-xs text-gray-500">Until {item.until}</div>}
                                </div>
                                <span className={`text-xs px-2 py-1 rounded ${
                                    item.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                    {item.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Upcoming Setup</h3>
                    <div className="space-y-3">
                        {[
                            { task: 'Photography Setup', date: 'Nov 30', status: 'Pending' },
                            { task: 'Current Teardown', date: 'Dec 15', status: 'Scheduled' },
                            { task: 'New Installation', date: 'Dec 16', status: 'Planned' }
                        ].map((task, idx) => (
                            <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-medium text-sm md:text-base">{task.task}</div>
                                        <div className="text-xs text-gray-500">{task.date}</div>
                                    </div>
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                        {task.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function CuratorSales({ isMobile }) {
    const sales = [
        { id: 1, artwork: 'Golden Sunset', artist: 'Meera Sen', price: 12000, commission: 1200, buyer: 'Priya S', date: 'Nov 18' },
        { id: 2, artwork: 'Urban Life', artist: 'Vikram Bose', price: 8500, commission: 850, buyer: 'Rajesh K', date: 'Nov 15' },
        { id: 3, artwork: 'Abstract Dreams', artist: 'Priya Roy', price: 15000, commission: 1500, buyer: 'Sneha D', date: 'Nov 12' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Sales Tracking</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Sales" value="₹42,500" subtitle="This month" icon="dollar" isMobile={isMobile} />
                <StatCard title="Commission" value="₹4,250" subtitle="Earned (10%)" icon="trending" isMobile={isMobile} />
                <StatCard title="Artworks Sold" value="18" subtitle="This month" icon="image" isMobile={isMobile} />
                <StatCard title="Avg Price" value="₹2,361" subtitle="Per artwork" icon="chart" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-semibold">Recent Sales</h3>
                    <button className="text-pink-600 hover:text-pink-700 text-sm md:text-base">Export Report</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Artwork</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Artist</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Commission</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Buyer</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {sales.map(sale => (
                                <tr key={sale.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">{sale.artwork}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{sale.artist}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{sale.price.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base text-green-600 font-medium">₹{sale.commission.toLocaleString()}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{sale.buyer}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{sale.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function CuratorGallery({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Artwork Catalog</h1>
                <button className="bg-pink-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-pink-600 font-medium text-sm md:text-base">
                    + Add Artwork
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Works" value="142" subtitle="In catalog" icon="image" isMobile={isMobile} />
                <StatCard title="On Display" value="24" subtitle="Currently" icon="trending" isMobile={isMobile} />
                <StatCard title="Available" value="89" subtitle="For sale" icon="star" isMobile={isMobile} />
                <StatCard title="Sold" value="29" subtitle="This year" icon="dollar" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                    { title: 'Golden Sunset', artist: 'Meera Sen', medium: 'Oil on Canvas', price: 12000, status: 'Available' },
                    { title: 'Urban Life', artist: 'Vikram Bose', medium: 'Photography', price: 8500, status: 'Sold' },
                    { title: 'Abstract Dreams', artist: 'Priya Roy', medium: 'Acrylic', price: 15000, status: 'Available' },
                    { title: 'River Flow', artist: 'Anjali Roy', medium: 'Digital Art', price: 6000, status: 'Available' },
                    { title: 'Mountain View', artist: 'Meera Sen', medium: 'Watercolor', price: 9500, status: 'Reserved' },
                    { title: 'City Lights', artist: 'Vikram Bose', medium: 'Photography', price: 7800, status: 'Available' },
                    { title: 'Nature\'s Beauty', artist: 'Priya Roy', medium: 'Oil on Canvas', price: 14000, status: 'Available' },
                    { title: 'Modern Life', artist: 'Anjali Roy', medium: 'Mixed Media', price: 11000, status: 'Available' }
                ].map((artwork, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                            <span className="text-4xl">🎨</span>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-sm md:text-base mb-1">{artwork.title}</h3>
                            <p className="text-xs text-gray-600 mb-2">{artwork.artist}</p>
                            <p className="text-xs text-gray-500 mb-2">{artwork.medium}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold">₹{artwork.price.toLocaleString()}</span>
                                <span className={`text-xs px-2 py-1 rounded ${
                                    artwork.status === 'Available' ? 'bg-green-100 text-green-800' :
                                    artwork.status === 'Sold' ? 'bg-gray-100 text-gray-800' :
                                    'bg-yellow-100 text-yellow-800'
                                }`}>
                                    {artwork.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function CuratorApplications({ isMobile }) {
    const applications = [
        { id: 1, name: 'Sanjay Kumar', type: 'Artist Registration', specialization: 'Sculpture', submitted: 'Nov 18', status: 'Pending' },
        { id: 2, name: 'Rita Das', type: 'Exhibition Proposal', specialization: 'Photography', submitted: 'Nov 16', status: 'Under Review' },
        { id: 3, name: 'Arun Sen', type: 'Artist Registration', specialization: 'Oil Painting', submitted: 'Nov 15', status: 'Approved' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Application Review</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total" value="28" subtitle="All applications" icon="file" isMobile={isMobile} />
                <StatCard title="Pending" value="8" subtitle="Need review" icon="clock" isMobile={isMobile} />
                <StatCard title="Approved" value="18" subtitle="This month" icon="award" isMobile={isMobile} />
                <StatCard title="Approval Rate" value="72%" subtitle="Overall" icon="trending" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Applicant</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Specialization</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Submitted</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {applications.map(app => (
                                <tr key={app.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">{app.name}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{app.type}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{app.specialization}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{app.submitted}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                            app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-pink-600 hover:text-pink-800 text-xs md:text-sm">Review</button>
                                            {app.status === 'Pending' && (
                                                <>
                                                    <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Approve</button>
                                                    <button className="text-red-600 hover:text-red-800 text-xs md:text-sm">Reject</button>
                                                </>
                                            )}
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

function CuratorProfile({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Curator Profile</h1>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Name</label>
                        <input type="text" defaultValue="Sanjana Gupta" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Title</label>
                        <input type="text" defaultValue="Lead Curator" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input type="email" defaultValue="sanjana@goldenhues.com" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <input type="tel" defaultValue="+91 98765 54321" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-2">Bio</label>
                        <textarea rows={4} defaultValue="Art curator with 15+ years of experience in contemporary and traditional art. Specializing in Bengali art and cultural exhibitions." className="w-full px-4 py-2 border rounded-lg"></textarea>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Curation Experience</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-pink-50 rounded-lg">
                        <div className="text-2xl font-bold text-pink-700">15+</div>
                        <div className="text-sm text-gray-600">Years Active</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-700">48</div>
                        <div className="text-sm text-gray-600">Exhibitions</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-700">120+</div>
                        <div className="text-sm text-gray-600">Artists</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-700">8</div>
                        <div className="text-sm text-gray-600">Awards</div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Preferences</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Favorite Art Mediums</label>
                        <input type="text" defaultValue="Oil Painting, Sculpture, Photography" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Curation Philosophy</label>
                        <textarea rows={3} defaultValue="Celebrating cultural heritage while embracing contemporary expressions. Creating immersive experiences that connect artists with audiences." className="w-full px-4 py-2 border rounded-lg"></textarea>
                    </div>
                </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
                <button className="px-6 py-3 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600">Save Changes</button>
            </div>
        </div>
    );
}
