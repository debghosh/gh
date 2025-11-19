// ============================================
// The Golden Hues - Staff Portal Components
// Portal for cafe staff members
// ============================================

function StaffPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'dashboard', name: 'Dashboard', icon: 'home' },
        { id: 'tasks', name: 'Tasks', icon: 'list' },
        { id: 'customers', name: 'Customers', icon: 'users' },
        { id: 'orders', name: 'Orders', icon: 'coffee' },
        { id: 'schedule', name: 'Schedule', icon: 'calendar' },
        { id: 'messages', name: 'Messages', icon: 'message' },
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
                    <div className="text-sm text-gray-500 mb-4">Staff Portal</div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    if (isMobile) setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg text-sm md:text-base ${
                                    activeTab === tab.id ? 'bg-green-100 text-green-900' : 'text-gray-700 hover:bg-gray-100'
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
                        className="fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'dashboard' && <StaffDashboard isMobile={isMobile} />}
                    {activeTab === 'tasks' && <StaffTasks isMobile={isMobile} />}
                    {activeTab === 'customers' && <StaffCustomers isMobile={isMobile} />}
                    {activeTab === 'orders' && <StaffOrders isMobile={isMobile} />}
                    {activeTab === 'schedule' && <StaffSchedule isMobile={isMobile} />}
                    {activeTab === 'messages' && <StaffMessages isMobile={isMobile} />}
                    {activeTab === 'profile' && <StaffProfile isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}

function StaffDashboard({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Welcome, Anita! ☕</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Today's Shift" value="10AM-7PM" subtitle="9 hours" icon="clock" isMobile={isMobile} />
                <StatCard title="Orders" value="32" subtitle="Completed today" icon="coffee" isMobile={isMobile} />
                <StatCard title="Tasks" value="5/8" subtitle="Completed" icon="list" isMobile={isMobile} />
                <StatCard title="Tips" value="₹450" subtitle="Today" icon="dollar" isMobile={isMobile} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Today's Tasks</h3>
                    <div className="space-y-3">
                        {[
                            { task: 'Opening checklist', status: 'completed', time: '9:45 AM' },
                            { task: 'Restock coffee beans', status: 'completed', time: '10:30 AM' },
                            { task: 'Clean espresso machine', status: 'completed', time: '2:00 PM' },
                            { task: 'Prepare closing report', status: 'pending', time: '6:30 PM' },
                            { task: 'Closing checklist', status: 'pending', time: '7:00 PM' }
                        ].map((item, idx) => (
                            <div key={idx} className={`p-3 rounded-lg ${item.status === 'completed' ? 'bg-green-50' : 'bg-gray-50'}`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <input type="checkbox" checked={item.status === 'completed'} className="w-4 h-4" readOnly />
                                        <span className={`font-medium text-sm md:text-base ${item.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                                            {item.task}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-500">{item.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-medium">Clock In/Out</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">Take Break</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">New Order</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-medium">Customer Lookup</button>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl p-6 md:p-8 text-white">
                <h3 className="text-xl md:text-2xl font-semibold mb-3">Announcements</h3>
                <ul className="space-y-2 text-sm md:text-base">
                    <li>• New menu items launching next week - training on Tuesday</li>
                    <li>• Staff meeting scheduled for Friday at 3 PM</li>
                    <li>• Remember to update your availability for next month</li>
                </ul>
            </div>
        </div>
    );
}

function StaffTasks({ isMobile }) {
    const tasks = [
        { id: 1, task: 'Opening checklist', priority: 'High', category: 'Opening', status: 'Completed', time: '9:45 AM' },
        { id: 2, task: 'Restock coffee beans', priority: 'High', category: 'Inventory', status: 'Completed', time: '10:30 AM' },
        { id: 3, task: 'Clean espresso machine', priority: 'Medium', category: 'Maintenance', status: 'Completed', time: '2:00 PM' },
        { id: 4, task: 'Prepare closing report', priority: 'High', category: 'Closing', status: 'Pending', time: '6:30 PM' },
        { id: 5, task: 'Restock milk and dairy', priority: 'Medium', category: 'Inventory', status: 'Pending', time: '5:00 PM' },
        { id: 6, task: 'Wipe down tables', priority: 'Low', category: 'Cleaning', status: 'Pending', time: '4:00 PM' },
        { id: 7, task: 'Closing checklist', priority: 'High', category: 'Closing', status: 'Pending', time: '7:00 PM' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">My Tasks</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Total" value="8" subtitle="Tasks today" icon="list" isMobile={isMobile} />
                <StatCard title="Completed" value="5" subtitle="Done" icon="award" isMobile={isMobile} />
                <StatCard title="Pending" value="3" subtitle="Remaining" icon="clock" isMobile={isMobile} />
                <StatCard title="Progress" value="63%" subtitle="Completion rate" icon="trending" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Task</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Priority</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {tasks.map(task => (
                                <tr key={task.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">{task.task}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{task.category}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            task.priority === 'High' ? 'bg-red-100 text-red-800' :
                                            task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {task.priority}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{task.time}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                            {task.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        {task.status === 'Pending' && (
                                            <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Mark Done</button>
                                        )}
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

function StaffCustomers({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Customer Lookup</h1>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Quick Search</h3>
                <input
                    type="text"
                    placeholder="Search by name, phone, or email..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-sm md:text-base"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Today's VIP Customers</h3>
                    <div className="space-y-3">
                        {[
                            { name: 'Sneha Das', tier: 'Guru', points: 12450, lastOrder: 'Hemanta Cold Brew' },
                            { name: 'Priya Sharma', tier: 'Kalakar', points: 5230, lastOrder: 'Madhur Latte' }
                        ].map((customer, idx) => (
                            <div key={idx} className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-sm md:text-base">{customer.name}</span>
                                    <span className="text-xs bg-amber-200 px-2 py-1 rounded">{customer.tier}</span>
                                </div>
                                <div className="text-xs text-gray-600">
                                    <div>Points: {customer.points.toLocaleString()}</div>
                                    <div>Last: {customer.lastOrder}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-lg md:text-xl font-semibold mb-4">Birthday Customers</h3>
                    <div className="space-y-3">
                        {[
                            { name: 'Rajesh Kumar', birthday: 'Today', specialOffer: '500 bonus points' },
                            { name: 'Amit Sengupta', birthday: 'Tomorrow', specialOffer: 'Free dessert' }
                        ].map((customer, idx) => (
                            <div key={idx} className="p-3 bg-pink-50 border border-pink-200 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-sm md:text-base">🎂 {customer.name}</span>
                                    <span className="text-xs text-pink-700">{customer.birthday}</span>
                                </div>
                                <div className="text-xs text-gray-600">Special: {customer.specialOffer}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Recent Customers</h3>
                <div className="space-y-2">
                    {[
                        { name: 'Vikram Bose', tier: 'Kalakar', order: 'Ei Poth Espresso', amount: 150, time: '2:30 PM' },
                        { name: 'Meera Ghosh', tier: 'Legend', order: 'Golden Cheesecake Set', amount: 380, time: '1:45 PM' },
                        { name: 'Anjali Roy', tier: 'Shrotā', order: 'Assam Tea', amount: 80, time: '12:15 PM' }
                    ].map((customer, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <div className="font-medium text-sm md:text-base">{customer.name}</div>
                                <div className="text-xs text-gray-600">{customer.order} • ₹{customer.amount}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs bg-gray-200 px-2 py-1 rounded mb-1">{customer.tier}</div>
                                <div className="text-xs text-gray-500">{customer.time}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StaffOrders({ isMobile }) {
    const orders = [
        { id: 1, orderNo: '142', customer: 'Priya S', items: 'Latte x2, Croissant', amount: 340, status: 'Preparing', time: '3:45 PM' },
        { id: 2, orderNo: '141', customer: 'Amit K', items: 'Cold Brew, Cake', amount: 280, status: 'Ready', time: '3:30 PM' },
        { id: 3, orderNo: '140', customer: 'Sneha D', items: 'Espresso, Sandwich', amount: 220, status: 'Served', time: '3:15 PM' }
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-4 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Orders</h1>
                <button className="bg-green-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-green-600 font-medium text-sm md:text-base">
                    + New Order
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Today" value="32" subtitle="Orders" icon="coffee" isMobile={isMobile} />
                <StatCard title="Preparing" value="3" subtitle="Active" icon="clock" isMobile={isMobile} />
                <StatCard title="Revenue" value="₹8,450" subtitle="Today" icon="dollar" isMobile={isMobile} />
                <StatCard title="Avg Time" value="8 min" subtitle="Per order" icon="trending" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Order #</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Items</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Time</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-4 md:px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {orders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">#{order.orderNo}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base">{order.customer}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{order.items}</td>
                                    <td className="px-4 md:px-6 py-4 text-sm md:text-base font-medium">₹{order.amount}</td>
                                    <td className="px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600">{order.time}</td>
                                    <td className="px-4 md:px-6 py-4">
                                        <span className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            order.status === 'Preparing' ? 'bg-yellow-100 text-yellow-800' :
                                            order.status === 'Ready' ? 'bg-blue-100 text-blue-800' :
                                            'bg-green-100 text-green-800'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-6 py-4">
                                        <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">View</button>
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

function StaffSchedule({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">My Schedule</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="This Week" value="42 hrs" subtitle="Scheduled" icon="calendar" isMobile={isMobile} />
                <StatCard title="This Month" value="168 hrs" subtitle="Total" icon="clock" isMobile={isMobile} />
                <StatCard title="Next Shift" value="Tomorrow" subtitle="10 AM - 7 PM" icon="trending" isMobile={isMobile} />
                <StatCard title="Time Off" value="5 days" subtitle="Available" icon="star" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">This Week's Schedule</h3>
                <div className="space-y-3">
                    {[
                        { day: 'Monday', date: 'Nov 20', shift: '10:00 AM - 7:00 PM', break: '2:00 PM - 2:30 PM' },
                        { day: 'Tuesday', date: 'Nov 21', shift: '10:00 AM - 7:00 PM', break: '2:00 PM - 2:30 PM' },
                        { day: 'Wednesday', date: 'Nov 22', shift: 'OFF', break: '-' },
                        { day: 'Thursday', date: 'Nov 23', shift: '10:00 AM - 7:00 PM', break: '2:00 PM - 2:30 PM' },
                        { day: 'Friday', date: 'Nov 24', shift: '10:00 AM - 7:00 PM', break: '2:00 PM - 2:30 PM' },
                        { day: 'Saturday', date: 'Nov 25', shift: '8:00 AM - 5:00 PM', break: '12:00 PM - 12:30 PM' },
                        { day: 'Sunday', date: 'Nov 26', shift: 'OFF', break: '-' }
                    ].map((schedule, idx) => (
                        <div key={idx} className={`p-3 rounded-lg ${schedule.shift === 'OFF' ? 'bg-gray-50' : 'bg-green-50'}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-semibold text-sm md:text-base">{schedule.day}, {schedule.date}</div>
                                    <div className="text-xs md:text-sm text-gray-600">Shift: {schedule.shift}</div>
                                    {schedule.break !== '-' && <div className="text-xs text-gray-500">Break: {schedule.break}</div>}
                                </div>
                                {schedule.shift !== 'OFF' && (
                                    <button className="text-green-600 hover:text-green-800 text-xs md:text-sm">Swap</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Request Time Off</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Start Date</label>
                        <input type="date" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">End Date</label>
                        <input type="date" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-2">Reason</label>
                        <textarea rows={3} className="w-full px-4 py-2 border rounded-lg" placeholder="Optional"></textarea>
                    </div>
                </div>
                <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-medium mt-4">Submit Request</button>
            </div>
        </div>
    );
}

function StaffMessages({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Messages</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6">
                <StatCard title="Inbox" value="12" subtitle="Messages" icon="message" isMobile={isMobile} />
                <StatCard title="Unread" value="3" subtitle="New" icon="star" isMobile={isMobile} />
                <StatCard title="Team" value="8" subtitle="Active staff" icon="users" isMobile={isMobile} />
                <StatCard title="Manager" value="Available" subtitle="Online now" icon="clock" isMobile={isMobile} />
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Quick Messages</h3>
                <div className="space-y-3">
                    {[
                        { from: 'Manager', message: 'Great job today! Customer feedback was excellent.', time: '4:30 PM', unread: true },
                        { from: 'Team Chat', message: 'Suresh: Running low on whole milk', time: '2:15 PM', unread: true },
                        { from: 'Admin', message: 'Schedule for next week is now available', time: 'Yesterday', unread: false }
                    ].map((msg, idx) => (
                        <div key={idx} className={`p-3 rounded-lg ${msg.unread ? 'bg-green-50' : 'bg-gray-50'}`}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                        <span className="font-semibold text-sm md:text-base">{msg.from}</span>
                                        {msg.unread && <span className="bg-green-500 w-2 h-2 rounded-full"></span>}
                                    </div>
                                    <p className="text-xs md:text-sm text-gray-600">{msg.message}</p>
                                </div>
                                <span className="text-xs text-gray-500 ml-4">{msg.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Send Message</h3>
                <div className="space-y-4">
                    <select className="w-full px-4 py-2 border rounded-lg">
                        <option>Select Recipient</option>
                        <option>Manager</option>
                        <option>Team Chat</option>
                        <option>Admin</option>
                    </select>
                    <textarea rows={4} placeholder="Type your message..." className="w-full px-4 py-2 border rounded-lg"></textarea>
                    <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-medium">Send Message</button>
                </div>
            </div>
        </div>
    );
}

function StaffProfile({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">My Profile</h1>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <input type="text" defaultValue="Anita Das" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Employee ID</label>
                        <input type="text" defaultValue="EMP-2024-042" className="w-full px-4 py-2 border rounded-lg" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input type="email" defaultValue="anita.das@goldenhues.com" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <input type="tel" defaultValue="+91 98765 43211" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Emergency Contact</label>
                        <input type="tel" defaultValue="+91 98765 00000" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Date of Birth</label>
                        <input type="date" defaultValue="1995-03-15" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Work Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Position</label>
                        <input type="text" defaultValue="Barista" className="w-full px-4 py-2 border rounded-lg" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Department</label>
                        <input type="text" defaultValue="Cafe Operations" className="w-full px-4 py-2 border rounded-lg" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Hire Date</label>
                        <input type="date" defaultValue="2024-01-15" className="w-full px-4 py-2 border rounded-lg" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Employment Type</label>
                        <input type="text" defaultValue="Full-Time" className="w-full px-4 py-2 border rounded-lg" disabled />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
                <h3 className="text-lg md:text-xl font-semibold mb-4">Performance Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-700">1,248</div>
                        <div className="text-sm text-gray-600">Total Hours</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-700">94%</div>
                        <div className="text-sm text-gray-600">Attendance</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-700">4.8</div>
                        <div className="text-sm text-gray-600">Rating</div>
                    </div>
                    <div className="text-center p-4 bg-amber-50 rounded-lg">
                        <div className="text-2xl font-bold text-amber-700">12</div>
                        <div className="text-sm text-gray-600">Awards</div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end space-x-4">
                <button className="px-6 py-3 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600">Save Changes</button>
            </div>
        </div>
    );
}
