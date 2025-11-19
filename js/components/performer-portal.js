// ============================================
// The Golden Hues - Performer Portal Components
// Portal for artists and performers
// ============================================

function PerformerPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'dashboard', name: 'Dashboard', icon: 'home' },
        { id: 'bookings', name: 'Bookings', icon: 'calendar' },
        { id: 'payments', name: 'Payments', icon: 'dollar' },
        { id: 'analytics', name: 'Analytics', icon: 'chart' },
        { id: 'media', name: 'Media', icon: 'camera' },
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
                    <div className="text-sm text-gray-500 mb-4">Performer Portal</div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    if (isMobile) setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg text-sm md:text-base ${
                                    activeTab === tab.id ? 'bg-purple-100 text-purple-900' : 'text-gray-700 hover:bg-gray-100'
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
                        className="fixed bottom-4 right-4 bg-purple-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'dashboard' && <PerformerDashboard isMobile={isMobile} />}
                    {activeTab === 'bookings' && <PerformerBookings isMobile={isMobile} />}
                    {activeTab === 'payments' && <PerformerPayments isMobile={isMobile} />}
                    {activeTab === 'analytics' && <PerformerAnalytics isMobile={isMobile} />}
                    {activeTab === 'media' && <PerformerMedia isMobile={isMobile} />}
                    {activeTab === 'profile' && <PerformerProfile isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}

function PerformerDashboard({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Welcome, Ravi Shankar! 🎤</h1>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Shows" value="24" subtitle="This year" icon="music" isMobile={isMobile} />
                <StatCard title="Avg Audience" value="68" subtitle="Per show" icon="users" isMobile={isMobile} />
                <StatCard title="Earnings" value="₹48,000" subtitle="This year" icon="dollar" isMobile={isMobile} />
                <StatCard title="Rating" value="4.8/5" subtitle="From 156 reviews" icon="star" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Upcoming Performances</h3>
                    <div className="space-y-3">
                        {[
                            { date: 'Nov 25', time: '8:00 PM', duration: '2 hrs', venue: 'Performance Zone', payment: '₹3,000' },
                            { date: 'Dec 2', time: '7:30 PM', duration: '3 hrs', venue: 'Performance Zone', payment: '₹4,500' }
                        ].map((show, idx) => (
                            <div key={idx} className="p-3 bg-purple-50 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-gray-900">{show.date} at {show.time}</span>
                                    <span className="text-sm text-purple-600 font-semibold">{show.payment}</span>
                                </div>
                                <div className="text-sm text-gray-600">{show.venue} • {show.duration}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 font-medium">Request Booking</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">Upload Media</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">View Schedule</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">Message Admin</button>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 md:p-8 text-white">
                <h3 className="text-xl md:text-2xl font-semibold mb-3">Performance Tips</h3>
                <ul className="space-y-2 text-sm md:text-base">
                    <li>• Arrive 30 minutes before your scheduled time</li>
                    <li>• Test all equipment before the performance</li>
                    <li>• Engage with the audience for better ratings</li>
                    <li>• Submit your set list 24 hours in advance</li>
                </ul>
            </div>
        </div>
    );
}

function PerformerBookings({ isMobile }) {
    const bookings = [
        { id: 1, date: 'Nov 25', time: '8:00 PM', duration: '2 hrs', status: 'Confirmed', payment: 3000, audience: 60 },
        { id: 2, date: 'Dec 2', time: '7:30 PM', duration: '3 hrs', status: 'Confirmed', payment: 4500, audience: 75 },
        { id: 3, date: 'Dec 10', time: '9:00 PM', duration: '2 hrs', status: 'Pending', payment: 3000, audience: 50 },
        { id: 4, date: 'Nov 15', time: '8:00 PM', duration: '2 hrs', status: 'Completed', payment: 3000, audience: 68 },
        { id: 5, date: 'Nov 8', time: '7:00 PM', duration: '3 hrs', status: 'Completed', payment: 4500, audience: 72 }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">My Bookings</h1>
                <button className="bg-purple-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-purple-600 font-medium text-sm md:text-base">
                    + Request Booking
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Shows" value="24" subtitle="All time" icon="music" isMobile={isMobile} />
                <StatCard title="Confirmed" value="2" subtitle="Upcoming" icon="calendar" isMobile={isMobile} />
                <StatCard title="Pending" value="1" subtitle="Awaiting approval" icon="clock" isMobile={isMobile} />
                <StatCard title="This Month" value="₹12,000" subtitle="Earnings" icon="dollar" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Request New Booking</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg text-sm md:text-base" />
                    <input type="time" className="px-4 py-2 border border-gray-300 rounded-lg text-sm md:text-base" />
                    <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm md:text-base">
                        <option>Duration</option>
                        <option>2 hours</option>
                        <option>3 hours</option>
                        <option>4 hours</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm md:text-base">
                        <option>Performance Type</option>
                        <option>Solo</option>
                        <option>Band</option>
                        <option>DJ Set</option>
                    </select>
                </div>
                <textarea placeholder="Special requirements..." rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg mt-4 text-sm md:text-base"></textarea>
                <button className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 font-medium mt-4">Submit Request</button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Duration</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Expected</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Payment</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {bookings.map(booking => (
                                <tr key={booking.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">
                                        <div className="font-medium">{booking.date}</div>
                                        <div className="text-xs md:text-sm text-gray-500">{booking.time}</div>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{booking.duration}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{booking.audience} people</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{booking.payment}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {booking.status}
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

function PerformerPayments({ isMobile }) {
    const payments = [
        { id: 1, date: 'Nov 15', show: 'Evening Performance', amount: 3000, status: 'Paid', method: 'Bank Transfer' },
        { id: 2, date: 'Nov 8', show: 'Special Event', amount: 4500, status: 'Paid', method: 'Bank Transfer' },
        { id: 3, date: 'Oct 28', show: 'Tribute Night', amount: 3000, status: 'Paid', method: 'Bank Transfer' },
        { id: 4, date: 'Nov 25', show: 'Upcoming Show', amount: 3000, status: 'Pending', method: 'Bank Transfer' },
        { id: 5, date: 'Dec 2', show: 'Upcoming Show', amount: 4500, status: 'Pending', method: 'Bank Transfer' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Payments & Earnings</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total Earned" value="₹48,000" subtitle="This year" icon="dollar" isMobile={isMobile} />
                <StatCard title="This Month" value="₹12,000" subtitle="4 shows" icon="trending" isMobile={isMobile} />
                <StatCard title="Pending" value="₹7,500" subtitle="2 shows" icon="clock" isMobile={isMobile} />
                <StatCard title="Next Payment" value="Nov 30" subtitle="₹7,500" icon="calendar" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
                        <input type="text" defaultValue="State Bank of India" className="w-full px-4 py-2 border rounded-lg text-sm md:text-base" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                        <input type="text" defaultValue="**** **** 5678" className="w-full px-4 py-2 border rounded-lg text-sm md:text-base" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">IFSC Code</label>
                        <input type="text" defaultValue="SBIN0001234" className="w-full px-4 py-2 border rounded-lg text-sm md:text-base" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Account Holder</label>
                        <input type="text" defaultValue="Ravi Shankar" className="w-full px-4 py-2 border rounded-lg text-sm md:text-base" />
                    </div>
                </div>
                <button className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 font-medium mt-4">Update Details</button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 md:p-6 border-b flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-semibold">Payment History</h3>
                    <button className="text-purple-600 hover:text-purple-700 text-sm md:text-base">Download Report</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Performance</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Method</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {payments.map(payment => (
                                <tr key={payment.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{payment.date}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{payment.show}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{payment.amount}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{payment.method}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            payment.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {payment.status}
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

function PerformerAnalytics({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Performance Analytics</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Avg Audience" value="68" subtitle="Per show" icon="users" isMobile={isMobile} />
                <StatCard title="Rating" value="4.8/5" subtitle="156 reviews" icon="star" isMobile={isMobile} />
                <StatCard title="Growth" value="+15%" subtitle="vs last month" icon="trending" isMobile={isMobile} />
                <StatCard title="Total Shows" value="24" subtitle="This year" icon="music" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Audience Trend</h3>
                    <div className="space-y-3">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => {
                            const values = [45, 52, 58, 65, 68, 72];
                            return (
                                <div key={idx}>
                                    <div className="flex justify-between mb-1 text-sm">
                                        <span>{month}</span>
                                        <span className="font-semibold">{values[idx]} avg</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(values[idx]/80)*100}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Audience Feedback</h3>
                    <div className="space-y-4">
                        {[
                            { aspect: 'Stage Presence', rating: 4.9 },
                            { aspect: 'Song Selection', rating: 4.7 },
                            { aspect: 'Audience Engagement', rating: 4.8 },
                            { aspect: 'Sound Quality', rating: 4.6 },
                            { aspect: 'Overall Experience', rating: 4.8 }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium">{item.aspect}</span>
                                    <span className="text-sm font-semibold text-purple-600">{item.rating}/5</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(item.rating/5)*100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Recent Reviews</h3>
                <div className="space-y-4">
                    {[
                        { name: 'Priya S', rating: 5, comment: 'Amazing performance! Great energy and song selection.', date: 'Nov 15' },
                        { name: 'Amit K', rating: 5, comment: 'Best show I\'ve attended this year. Highly recommended!', date: 'Nov 8' },
                        { name: 'Sneha D', rating: 4, comment: 'Really enjoyed the set. Would love to see more variety.', date: 'Oct 28' }
                    ].map((review, idx) => (
                        <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold">{review.name}</span>
                                <span className="text-xs md:text-sm text-gray-500">{review.date}</span>
                            </div>
                            <div className="text-yellow-400 mb-2">{'⭐'.repeat(review.rating)}</div>
                            <p className="text-sm text-gray-600">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function PerformerMedia({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Media & Portfolio</h1>
                <button className="bg-purple-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-purple-600 font-medium text-sm md:text-base">
                    + Upload Media
                </button>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Profile Media</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                        <div className="w-full aspect-square bg-purple-100 rounded-xl flex items-center justify-center mb-2">
                            <span className="text-4xl">🎤</span>
                        </div>
                        <div className="text-sm font-medium">Profile Photo</div>
                    </div>
                    <div className="text-center">
                        <div className="w-full aspect-square bg-purple-100 rounded-xl flex items-center justify-center mb-2">
                            <span className="text-4xl">🎵</span>
                        </div>
                        <div className="text-sm font-medium">Cover Image</div>
                    </div>
                    <div className="text-center">
                        <div className="w-full aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-dashed">
                            <span className="text-2xl">+</span>
                        </div>
                        <div className="text-sm text-gray-500">Add Photo</div>
                    </div>
                    <div className="text-center">
                        <div className="w-full aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-dashed">
                            <span className="text-2xl">+</span>
                        </div>
                        <div className="text-sm text-gray-500">Add Photo</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Performance Videos</h3>
                    <div className="space-y-3">
                        {['Tribute Night - Nov 15', 'Open Mic - Nov 8', 'Special Event - Oct 28'].map((video, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-purple-200 rounded flex items-center justify-center">
                                        <span className="text-xl">▶️</span>
                                    </div>
                                    <span className="text-sm font-medium">{video}</span>
                                </div>
                                <button className="text-purple-600 text-sm">View</button>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 border-2 border-dashed rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-600">
                        + Upload Video
                    </button>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Audio Samples</h3>
                    <div className="space-y-3">
                        {['Sample Track 1.mp3', 'Sample Track 2.mp3', 'Sample Track 3.mp3'].map((audio, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-purple-200 rounded flex items-center justify-center">
                                        <span className="text-xl">🎵</span>
                                    </div>
                                    <span className="text-sm font-medium">{audio}</span>
                                </div>
                                <button className="text-purple-600 text-sm">Play</button>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 border-2 border-dashed rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-600">
                        + Upload Audio
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg md:text-xl font-semibold">Press Kit</h3>
                    <button className="text-purple-600 hover:text-purple-700 text-sm md:text-base">Download All</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Bio', 'Photos', 'Music Samples', 'Reviews'].map((item, idx) => (
                        <div key={idx} className="p-4 border rounded-lg text-center hover:border-purple-500 cursor-pointer">
                            <div className="text-3xl mb-2">📄</div>
                            <div className="text-sm font-medium">{item}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function PerformerProfile({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Performer Profile</h1>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input type="text" defaultValue="Ravi Shankar" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Artist Name</label>
                        <input type="text" defaultValue="Ravi The Melodist" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" defaultValue="ravi@email.com" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                        <textarea rows={4} defaultValue="Professional musician with 10+ years of experience in Bengali folk and classical fusion. Specializing in live performances and acoustic sets." className="w-full px-4 py-2 border rounded-lg"></textarea>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Performance Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Genre/Style</label>
                        <input type="text" defaultValue="Folk, Classical Fusion" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Performance Type</label>
                        <input type="text" defaultValue="Solo Acoustic" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Equipment Owned</label>
                        <input type="text" defaultValue="Guitar, Harmonium, Mic" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Years Experience</label>
                        <input type="text" defaultValue="10+ years" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Availability</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b">
                        <span className="font-medium">Monday - Friday</span>
                        <span className="text-green-600">Available</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b">
                        <span className="font-medium">Weekends</span>
                        <span className="text-green-600">Available</span>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time Slots</label>
                        <input type="text" defaultValue="7 PM - 11 PM" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Advance Booking Notice</label>
                        <select className="w-full px-4 py-2 border rounded-lg">
                            <option>1 week</option>
                            <option>2 weeks</option>
                            <option>1 month</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Social Media</h3>
                <div className="space-y-3">
                    {[
                        { platform: 'Instagram', handle: '@ravithemelodist' },
                        { platform: 'YouTube', handle: 'RaviMusic' },
                        { platform: 'Facebook', handle: 'RaviShankarMusic' }
                    ].map((social, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <div className="font-medium text-sm">{social.platform}</div>
                                <div className="text-sm text-gray-600">{social.handle}</div>
                            </div>
                            <button className="text-purple-600 text-sm">Edit</button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
                <button className="px-6 py-3 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600">Save Changes</button>
            </div>
        </div>
    );
}
