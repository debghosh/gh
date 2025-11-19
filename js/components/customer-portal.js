// ============================================
// The Golden Hues - Customer Portal Components
// All customer-facing portal components
// ============================================

// Customer Portal Main Component
function CustomerPortal({ isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const tabs = [
        { id: 'dashboard', name: 'Dashboard', icon: 'home' },
        { id: 'points', name: 'Earn Points', icon: 'award' },
        { id: 'rewards', name: 'Rewards', icon: 'star' },
        { id: 'book', name: 'Book Spaces', icon: 'calendar' },
        { id: 'events', name: 'Events', icon: 'music' },
        { id: 'quizzes', name: 'Quizzes', icon: 'book' },
        { id: 'gallery', name: 'Gallery', icon: 'camera' },
        { id: 'profile', name: 'Profile', icon: 'user' }
    ];

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        if (isMobile) setSidebarOpen(false);
    };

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
            <div className={`sidebar w-64 bg-white border-r border-gray-200 ${isMobile && sidebarOpen ? 'active' : ''} ${isMobile && !sidebarOpen ? 'hidden' : ''}`}>
                <div className="p-4 md:p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="text-sm text-gray-500">Customer Portal</div>
                        {isMobile && (
                            <button onClick={() => setSidebarOpen(false)} className="text-gray-500">
                                <Icon name="close" className="text-xl" />
                            </button>
                        )}
                    </div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => handleTabClick(tab.id)}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                                    activeTab === tab.id ? 'bg-amber-100 text-amber-900' : 'text-gray-700 hover:bg-gray-100'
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
                        className="fixed bottom-4 right-4 bg-amber-500 text-white p-4 rounded-full shadow-lg z-30"
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    {activeTab === 'dashboard' && <CustomerDashboard isMobile={isMobile} />}
                    {activeTab === 'points' && <EarnPoints isMobile={isMobile} />}
                    {activeTab === 'rewards' && <Rewards isMobile={isMobile} />}
                    {activeTab === 'book' && <BookSpaces isMobile={isMobile} />}
                    {activeTab === 'events' && <Events isMobile={isMobile} />}
                    {activeTab === 'quizzes' && <Quizzes isMobile={isMobile} />}
                    {activeTab === 'gallery' && <Gallery isMobile={isMobile} />}
                    {activeTab === 'profile' && <ProfilePage isMobile={isMobile} />}
                </div>
            </div>
        </div>
    );
}

// Customer Dashboard Component
function CustomerDashboard({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 md:mb-8">
                Welcome back, {SAMPLE_DATA.customer.name}! 👋
            </h1>
            
            {/* Stats Grid - Responsive */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Swar Points" value={SAMPLE_DATA.customer.points.toLocaleString()} subtitle="Available" icon="award" isMobile={isMobile} />
                <StatCard title="Tier Status" value={SAMPLE_DATA.customer.tier} subtitle="Level 2/5" icon="star" isMobile={isMobile} />
                <StatCard title="Next Reward" value="550pts" subtitle="Free Coffee" icon="coffee" isMobile={isMobile} />
                <StatCard title="Birthday" value="15 days" subtitle="Special discount!" icon="calendar" isMobile={isMobile} />
            </div>

            {/* Three Column Layout - Stack on Mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                {/* Recent Activity */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                        <ActivityItem item="Coffee" points={150} date="Nov 15" />
                        <ActivityItem item="Quiz" points={50} date="Nov 15" />
                        <ActivityItem item="Check-in" points={10} date="Nov 15" />
                    </div>
                    <div className="mt-4 text-xs md:text-sm text-gray-600">
                        <div>Last Visit: Nov 15</div>
                        <div>Total Visits: {SAMPLE_DATA.customer.visits}</div>
                    </div>
                </div>

                {/* Upcoming Bookings */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Upcoming Bookings</h3>
                    <div className="space-y-3">
                        <BookingCard space="Pod 2" date="Nov 20" time="3:00 PM" duration="2 hrs" />
                        <BookingCard space="Performance Zone" date="Nov 25" time="7:00 PM" duration="3 hrs" />
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-2 md:space-y-3">
                        <button className="w-full bg-amber-500 text-white py-2 md:py-3 rounded-lg hover:bg-amber-600 font-medium text-sm md:text-base">Book Space</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">Order Now</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">Take Quiz</button>
                        <button className="w-full bg-gray-100 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-200 font-medium text-sm md:text-base">View Events</button>
                    </div>
                </div>
            </div>

            {/* Achievements - Responsive Grid */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base md:text-lg font-semibold">Achievements</h3>
                    <button className="text-amber-600 text-xs md:text-sm hover:underline">View All →</button>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
                    {['First Sip', '10th Visit', 'Night Owl', 'Quiz Master', 'Show Goer', '+15 more'].map((badge, idx) => (
                        <div key={idx} className="text-center">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-100 rounded-full flex items-center justify-center text-lg md:text-2xl mb-2 mx-auto">
                                {idx < 5 ? '🏆' : '•••'}
                            </div>
                            <div className="text-[10px] md:text-xs text-gray-600">{badge}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Special Offers - Stack on Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 md:p-8 text-white">
                    <h3 className="text-lg md:text-2xl font-semibold mb-2">Today's Special</h3>
                    <p className="text-base md:text-xl mb-3">Hemanta Brishti Cold Brew</p>
                    <div className="flex items-center space-x-2 md:space-x-3">
                        <span className="text-2xl md:text-3xl font-bold">₹145</span>
                        <span className="line-through text-amber-200 text-lg md:text-xl">₹180</span>
                        <span className="bg-white text-amber-600 px-2 md:px-3 py-1 rounded text-xs md:text-sm font-semibold">20% OFF</span>
                    </div>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 md:p-8 text-white">
                    <h3 className="text-lg md:text-2xl font-semibold mb-3">📸 Share Your Moment</h3>
                    <p className="mb-4 text-sm md:text-lg">Upload & win ₹2000 cafe credit!</p>
                    <button className="bg-white text-purple-600 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-gray-100 text-sm md:text-base">Upload Photo</button>
                </div>
            </div>
        </div>
    );
}

// Earn Points Page
function EarnPoints({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">
                Earn Swar Points 🏆
            </h1>

            {/* Progress Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="This Month" value="450" subtitle="Points earned" icon="award" isMobile={isMobile} />
                <StatCard title="This Week" value="120" subtitle="Points earned" icon="trending" isMobile={isMobile} />
                <StatCard title="Streak" value="5 days" subtitle="Daily check-ins" icon="star" isMobile={isMobile} />
                <StatCard title="Next Bonus" value="2 days" subtitle="Weekly bonus" icon="clock" isMobile={isMobile} />
            </div>

            {/* Point Earning Methods */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Ways to Earn Points</h2>
                <div className="space-y-3 md:space-y-4">
                    {[
                        { activity: 'Make a Purchase', points: '₹1 = 1 point', icon: '☕', frequency: 'Every visit', action: 'Order Now' },
                        { activity: 'Daily Check-in', points: '10 points', icon: '📍', frequency: 'Once per day', action: 'Check In' },
                        { activity: 'Take Daily Quiz', points: '25-100 points', icon: '📚', frequency: 'Once per day', action: 'Take Quiz' },
                        { activity: 'Attend Event', points: '50 points', icon: '🎵', frequency: 'Per event', action: 'View Events' },
                        { activity: 'Share on Social Media', points: '15 points', icon: '📱', frequency: '3x per day', action: 'Share Now' },
                        { activity: 'Refer a Friend', points: '100 points', icon: '👥', frequency: 'Unlimited', action: 'Invite Friend' },
                        { activity: 'Write a Review', points: '30 points', icon: '⭐', frequency: 'Per visit', action: 'Write Review' },
                        { activity: 'Upload Photo', points: '20 points', icon: '📸', frequency: '5x per day', action: 'Upload Photo' },
                        { activity: 'Complete Profile', points: '50 points', icon: '👤', frequency: 'One time', action: 'Complete' },
                        { activity: 'Birthday Bonus', points: '500 points', icon: '🎂', frequency: 'Yearly', action: 'Auto-credited' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-3 md:p-4 bg-gray-50 rounded-lg space-y-2 md:space-y-0">
                            <div className="flex items-center space-x-3 md:space-x-4">
                                <div className="text-2xl md:text-3xl">{item.icon}</div>
                                <div>
                                    <div className="font-semibold text-sm md:text-base">{item.activity}</div>
                                    <div className="text-xs md:text-sm text-gray-600">{item.frequency}</div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between md:justify-end space-x-3 md:space-x-4">
                                <div className="text-amber-600 font-bold text-sm md:text-base">{item.points}</div>
                                <button className="bg-amber-500 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg hover:bg-amber-600 text-xs md:text-sm font-medium">
                                    {item.action}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Special Bonuses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 md:p-8 text-white">
                    <h3 className="text-xl md:text-2xl font-semibold mb-3">🔥 Streak Bonus</h3>
                    <p className="text-sm md:text-base mb-4">Check in daily to earn bonus points!</p>
                    <div className="space-y-2 text-sm md:text-base">
                        <div>• 5 days: <span className="font-bold">+50 points</span></div>
                        <div>• 10 days: <span className="font-bold">+100 points</span></div>
                        <div>• 30 days: <span className="font-bold">+500 points</span></div>
                    </div>
                    <div className="mt-4 bg-white text-purple-600 px-4 py-2 rounded-lg inline-block font-semibold">
                        Current Streak: 5 days
                    </div>
                </div>

                <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 md:p-8 text-white">
                    <h3 className="text-xl md:text-2xl font-semibold mb-3">⚡ Point Multipliers</h3>
                    <p className="text-sm md:text-base mb-4">Special events with bonus points!</p>
                    <div className="space-y-2 text-sm md:text-base">
                        <div>• Happy Hours (3-5 PM): <span className="font-bold">2x points</span></div>
                        <div>• Weekend Bonus: <span className="font-bold">1.5x points</span></div>
                        <div>• Monthly Events: <span className="font-bold">3x points</span></div>
                    </div>
                    <button className="mt-4 bg-white text-amber-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
                        View Schedule
                    </button>
                </div>
            </div>

            {/* Point History */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg md:text-xl font-semibold">Recent Point Activity</h2>
                    <button className="text-amber-600 text-xs md:text-sm hover:underline">View All →</button>
                </div>
                <div className="space-y-2">
                    {[
                        { date: 'Nov 19, 2025', activity: 'Purchase - Latte', points: '+150', time: '2:30 PM' },
                        { date: 'Nov 19, 2025', activity: 'Daily Check-in', points: '+10', time: '2:00 PM' },
                        { date: 'Nov 18, 2025', activity: 'Daily Quiz', points: '+75', time: '6:45 PM' },
                        { date: 'Nov 18, 2025', activity: 'Social Media Share', points: '+15', time: '3:20 PM' },
                        { date: 'Nov 17, 2025', activity: 'Photo Upload', points: '+20', time: '1:15 PM' },
                        { date: 'Nov 17, 2025', activity: 'Event Attendance', points: '+50', time: '7:00 PM' },
                        { date: 'Nov 16, 2025', activity: 'Review Written', points: '+30', time: '4:30 PM' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 md:py-3 border-b border-gray-100">
                            <div className="flex-1">
                                <div className="font-medium text-xs md:text-sm">{item.activity}</div>
                                <div className="text-[10px] md:text-xs text-gray-500">{item.date} • {item.time}</div>
                            </div>
                            <div className="text-amber-600 font-bold text-sm md:text-base">{item.points}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Rewards Page
function Rewards({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 space-y-2 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Redeem Rewards</h1>
                <div className="text-xl md:text-2xl font-bold text-amber-600">Balance: 2,450 pts</div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {[
                    { name: 'Coffee', emoji: '☕', points: 1000, available: true },
                    { name: 'Dessert+Coffee', emoji: '🍰', points: 2000, available: true },
                    { name: 'Meal x2', emoji: '🍽️', points: 3500, available: false },
                    { name: 'Meeting Zone', emoji: '📅', points: 5000, available: false },
                    { name: 'Performance', emoji: '🎤', points: 7500, available: false },
                    { name: 'Vinyl Record', emoji: '💿', points: 10000, available: false },
                    { name: 'Merchandise', emoji: '👕', points: 6000, available: false },
                    { name: 'VIP Event', emoji: '🎫', points: 15000, available: false }
                ].map((reward, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 md:p-6 shadow-sm text-center">
                        <div className="text-3xl md:text-5xl mb-2 md:mb-3">{reward.emoji}</div>
                        <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">{reward.name}</h3>
                        <div className="text-base md:text-lg font-bold text-amber-600 mb-2 md:mb-3">{reward.points} pts</div>
                        <button className={`w-full py-1.5 md:py-2 rounded-lg text-xs md:text-sm ${reward.available ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-gray-200 text-gray-500'}`}>
                            {reward.available ? 'Redeem' : 'Locked'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Book Spaces Page
function BookSpaces({ isMobile }) {
    const [selectedSpace, setSelectedSpace] = useState(null);
    const [selectedDate, setSelectedDate] = useState('2025-11-20');
    const [selectedTime, setSelectedTime] = useState('');

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">
                Book a Space 📅
            </h1>

            {/* Space Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                {[
                    { id: 'pod', name: 'Meeting Pod', capacity: '2-4 people', rate: '₹200/hour', available: 4, amenities: ['WiFi', 'Whiteboard', 'Power'], icon: '🪑' },
                    { id: 'room', name: 'Meeting Room', capacity: '6-10 people', rate: '₹500/hour', available: 2, amenities: ['WiFi', 'Projector', 'Whiteboard', 'AC'], icon: '🏢' },
                    { id: 'performance', name: 'Performance Zone', capacity: '50-80 people', rate: '₹2000/hour', available: 1, amenities: ['Sound System', 'Stage', 'Lighting', 'Green Room'], icon: '🎤' }
                ].map((space) => (
                    <button
                        key={space.id}
                        onClick={() => setSelectedSpace(space.id)}
                        className={`text-left p-4 md:p-6 rounded-xl shadow-sm transition-all ${
                            selectedSpace === space.id 
                                ? 'bg-amber-50 border-2 border-amber-500' 
                                : 'bg-white border-2 border-transparent hover:border-gray-200'
                        }`}
                    >
                        <div className="text-3xl md:text-4xl mb-3">{space.icon}</div>
                        <h3 className="text-lg md:text-xl font-semibold mb-2">{space.name}</h3>
                        <div className="text-xs md:text-sm text-gray-600 space-y-1 mb-3">
                            <div>👥 {space.capacity}</div>
                            <div>💰 {space.rate}</div>
                            <div>✅ {space.available} available</div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                            {space.amenities.map((amenity, idx) => (
                                <span key={idx} className="text-[10px] md:text-xs bg-gray-100 px-2 py-1 rounded">
                                    {amenity}
                                </span>
                            ))}
                        </div>
                    </button>
                ))}
            </div>

            {/* Booking Form */}
            {selectedSpace && (
                <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Book Your Space</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                min="2025-11-20"
                                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 text-sm md:text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                            <select
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 text-sm md:text-base"
                            >
                                <option value="">Choose a time slot</option>
                                {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'].map(time => (
                                    <option key={time} value={time}>{time}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                            <select className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 text-sm md:text-base">
                                <option>1 hour</option>
                                <option>2 hours</option>
                                <option>3 hours</option>
                                <option>4 hours</option>
                                <option>Full day</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                            <input
                                type="number"
                                min="1"
                                max="80"
                                placeholder="Enter number"
                                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 text-sm md:text-base"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Purpose / Notes</label>
                            <textarea
                                rows="3"
                                placeholder="Tell us about your meeting or event..."
                                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 text-sm md:text-base"
                            ></textarea>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Additional Amenities</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                                {['Catering', 'Extra Chairs', 'Projector', 'Recording', 'Extended Hours', 'Decorations'].map((amenity, idx) => (
                                    <label key={idx} className="flex items-center space-x-2 text-sm">
                                        <input type="checkbox" className="rounded text-amber-500 focus:ring-amber-500" />
                                        <span>{amenity}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                    <button className="w-full md:w-auto mt-6 bg-amber-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-amber-600 font-semibold text-sm md:text-base">
                        Proceed to Payment
                    </button>
                </div>
            )}

            {/* Availability Calendar */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold mb-4">Today's Availability</h2>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-xs md:text-sm">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-2 md:py-3 px-2 md:px-4">Time</th>
                                <th className="text-left py-2 md:py-3 px-2 md:px-4">Pod 1</th>
                                <th className="text-left py-2 md:py-3 px-2 md:px-4">Pod 2</th>
                                <th className="text-left py-2 md:py-3 px-2 md:px-4">Room A</th>
                                <th className="text-left py-2 md:py-3 px-2 md:px-4">Performance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map((time, idx) => (
                                <tr key={time} className="border-b border-gray-100">
                                    <td className="py-2 md:py-3 px-2 md:px-4 font-medium">{time}</td>
                                    <td className="py-2 md:py-3 px-2 md:px-4">
                                        <span className={`inline-block w-full text-center py-1 rounded text-xs ${idx % 3 === 0 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                            {idx % 3 === 0 ? 'Booked' : 'Available'}
                                        </span>
                                    </td>
                                    <td className="py-2 md:py-3 px-2 md:px-4">
                                        <span className={`inline-block w-full text-center py-1 rounded text-xs ${idx % 4 === 0 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                            {idx % 4 === 0 ? 'Booked' : 'Available'}
                                        </span>
                                    </td>
                                    <td className="py-2 md:py-3 px-2 md:px-4">
                                        <span className={`inline-block w-full text-center py-1 rounded text-xs ${idx % 5 === 0 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                            {idx % 5 === 0 ? 'Booked' : 'Available'}
                                        </span>
                                    </td>
                                    <td className="py-2 md:py-3 px-2 md:px-4">
                                        <span className={`inline-block w-full text-center py-1 rounded text-xs ${idx >= 17 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                            {idx >= 17 ? 'Booked' : 'Available'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* My Bookings */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h2 className="text-lg md:text-xl font-semibold mb-4">My Bookings</h2>
                <div className="space-y-3">
                    {[
                        { space: 'Pod 2', date: 'Nov 20, 2025', time: '3:00 PM', duration: '2 hours', status: 'Confirmed', amount: '₹400' },
                        { space: 'Performance Zone', date: 'Nov 25, 2025', time: '7:00 PM', duration: '3 hours', status: 'Confirmed', amount: '₹6,000' },
                        { space: 'Room A', date: 'Nov 15, 2025', time: '2:00 PM', duration: '2 hours', status: 'Completed', amount: '₹1,000' }
                    ].map((booking, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-3 md:p-4 bg-gray-50 rounded-lg space-y-2 md:space-y-0">
                            <div className="flex-1">
                                <div className="font-semibold text-sm md:text-base">{booking.space}</div>
                                <div className="text-xs md:text-sm text-gray-600">{booking.date} • {booking.time} • {booking.duration}</div>
                            </div>
                            <div className="flex items-center justify-between md:justify-end space-x-3 md:space-x-4">
                                <div className="font-bold text-sm md:text-base">{booking.amount}</div>
                                <span className={`text-xs px-2 md:px-3 py-1 rounded ${
                                    booking.status === 'Confirmed' ? 'bg-green-50 text-green-700' : 'bg-gray-200 text-gray-700'
                                }`}>
                                    {booking.status}
                                </span>
                                {booking.status === 'Confirmed' && (
                                    <button className="text-amber-600 text-xs md:text-sm font-medium hover:underline">Modify</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Events Page
function Events({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Upcoming Events</h1>
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 md:p-10 text-white mb-6 md:mb-8">
                <div className="text-xs md:text-sm uppercase tracking-wide mb-2">🎵 Featured Event</div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">Sudhin Dasgupta Tribute Night</h2>
                <div className="flex flex-wrap items-center gap-2 md:gap-6 mb-4 md:mb-6 text-sm md:text-xl">
                    <span>Nov 22, 2025</span>
                    <span className="hidden md:inline">|</span>
                    <span>7:00 PM</span>
                    <span className="hidden md:inline">|</span>
                    <span>₹500</span>
                </div>
                <p className="text-sm md:text-lg mb-4 md:mb-6">Live performances by renowned artists</p>
                <button className="bg-white text-purple-600 px-6 md:px-8 py-2 md:py-3 rounded-lg font-semibold hover:bg-gray-100 text-sm md:text-lg">
                    Register Now
                </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {['Open Mic', 'Art Show', 'Coffee Talk', 'Album Launch', 'Poetry', 'Piano', 'Wine & Paint', 'Workshop'].map((event, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                        <div className="text-3xl md:text-4xl mb-2 md:mb-3">🎭</div>
                        <h3 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">{event}</h3>
                        <div className="text-xs md:text-sm text-gray-600 mb-2 md:mb-3">Nov {18 + idx}, 2025</div>
                        <button className="w-full bg-amber-500 text-white py-1.5 md:py-2 rounded-lg hover:bg-amber-600 text-xs md:text-sm">Register</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Quizzes Page
function Quizzes({ isMobile }) {
    const [selected, setSelected] = useState(null);
    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 space-y-2 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Daily Quiz Challenge 🎵</h1>
                <div className="text-base md:text-xl font-semibold text-amber-600">Streak: 5 days 🔥</div>
            </div>
            <div className="bg-white rounded-xl p-4 md:p-8 shadow-sm">
                <h2 className="text-lg md:text-2xl font-semibold mb-4 md:mb-6">Question of the Day</h2>
                <p className="text-sm md:text-lg mb-4 md:mb-6">In which film did Sudhin Dasgupta compose "Ei Poth Jodi Na Shesh Hoy"?</p>
                <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                    {['Saptapadi (1961)', 'Harano Sur (1957)', 'Bilet Pherat (1956)', 'Sare Chuattor (1953)'].map((answer, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelected(idx)}
                            className={`w-full text-left p-3 md:p-4 rounded-lg border-2 text-sm md:text-base ${selected === idx ? 'border-amber-500 bg-amber-50' : 'border-gray-200'}`}
                        >
                            <span className="font-medium">{String.fromCharCode(65 + idx)})</span> {answer}
                        </button>
                    ))}
                </div>
                <button className="w-full bg-amber-500 text-white py-3 md:py-4 rounded-lg hover:bg-amber-600 font-semibold text-base md:text-lg">Submit Answer</button>
            </div>
        </div>
    );
}

// Gallery Page
function Gallery({ isMobile }) {
    const [filter, setFilter] = useState('all');

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 space-y-3 md:space-y-0">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">Community Gallery 📸</h1>
                <button className="bg-amber-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-amber-600 font-semibold text-sm md:text-base">
                    📤 Upload Photo
                </button>
            </div>

            {/* Contest Banner */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 md:p-8 text-white mb-6 md:mb-8">
                <h2 className="text-xl md:text-2xl font-bold mb-2">📸 Monthly Photo Contest</h2>
                <p className="text-sm md:text-base mb-4">Share your Golden Hues moment and win ₹2,000 cafe credit!</p>
                <div className="flex flex-wrap gap-2 md:gap-3 text-xs md:text-sm">
                    <div className="bg-white/20 px-3 py-1 rounded">🏆 1st Prize: ₹2,000</div>
                    <div className="bg-white/20 px-3 py-1 rounded">🥈 2nd Prize: ₹1,000</div>
                    <div className="bg-white/20 px-3 py-1 rounded">🥉 3rd Prize: ₹500</div>
                    <div className="bg-white/20 px-3 py-1 rounded">⏰ Ends: Nov 30</div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 md:gap-3 mb-6">
                {['all', 'featured', 'my-photos', 'recent', 'popular'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium capitalize ${
                            filter === f 
                                ? 'bg-amber-500 text-white' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {f.replace('-', ' ')}
                    </button>
                ))}
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                {[
                    { user: 'Priya M.', emoji: '☕', caption: 'Perfect morning brew', likes: 24, comments: 5, date: '2 hours ago', featured: true },
                    { user: 'Rahul K.', emoji: '🎵', caption: 'Amazing live performance!', likes: 45, comments: 8, date: '5 hours ago' },
                    { user: 'Ananya S.', emoji: '🍰', caption: 'Dessert goals', likes: 32, comments: 6, date: '1 day ago' },
                    { user: 'Arjun P.', emoji: '📚', caption: 'Quiz night fun', likes: 18, comments: 3, date: '1 day ago' },
                    { user: 'Sneha R.', emoji: '🎭', caption: 'Cultural evening', likes: 56, comments: 12, date: '2 days ago', featured: true },
                    { user: 'Vikram D.', emoji: '🌅', caption: 'Sunset vibes', likes: 67, comments: 15, date: '2 days ago' },
                    { user: 'Meera J.', emoji: '👥', caption: 'Team meeting success', likes: 29, comments: 7, date: '3 days ago' },
                    { user: 'Karthik N.', emoji: '🎨', caption: 'Art exhibition love', likes: 41, comments: 9, date: '3 days ago', featured: true },
                    { user: 'Divya T.', emoji: '🍵', caption: 'Tea time bliss', likes: 38, comments: 4, date: '4 days ago' },
                    { user: 'Rohan B.', emoji: '🏆', caption: 'Quiz champion!', likes: 52, comments: 11, date: '4 days ago' },
                    { user: 'Lakshmi V.', emoji: '🎹', caption: 'Piano night magic', likes: 63, comments: 14, date: '5 days ago' },
                    { user: 'Aditya M.', emoji: '☀️', caption: 'Morning routine', likes: 27, comments: 5, date: '5 days ago' }
                ].map((photo, idx) => (
                    <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        {photo.featured && (
                            <div className="bg-amber-500 text-white text-center py-1 text-xs font-semibold">
                                ⭐ Featured
                            </div>
                        )}
                        <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-5xl md:text-6xl">
                            {photo.emoji}
                        </div>
                        <div className="p-3 md:p-4">
                            <div className="font-semibold text-xs md:text-sm mb-1">{photo.user}</div>
                            <div className="text-xs md:text-sm text-gray-600 mb-2 line-clamp-2">{photo.caption}</div>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <div className="flex items-center space-x-3">
                                    <span>❤️ {photo.likes}</span>
                                    <span>💬 {photo.comments}</span>
                                </div>
                                <span>{photo.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Upload Guidelines */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                <h2 className="text-lg md:text-xl font-semibold mb-4">Photo Guidelines</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <h3 className="font-semibold text-green-600 mb-2">✅ Do's</h3>
                        <ul className="space-y-1 text-gray-600">
                            <li>• Share authentic moments</li>
                            <li>• Use good lighting</li>
                            <li>• Include #TheGoldenHuesMoment</li>
                            <li>• Tag friends and location</li>
                            <li>• Be creative and unique</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-red-600 mb-2">❌ Don'ts</h3>
                        <ul className="space-y-1 text-gray-600">
                            <li>• No inappropriate content</li>
                            <li>• Don't use heavy filters</li>
                            <li>• No promotional material</li>
                            <li>• Respect others' privacy</li>
                            <li>• No copyrighted content</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-4 p-3 bg-amber-50 rounded-lg text-xs md:text-sm">
                    <strong>💡 Pro Tip:</strong> Photos uploaded between 3-5 PM get 2x likes boost! Earn 20 Swar Points per photo (max 5 per day).
                </div>
            </div>
        </div>
    );
}

// Profile Page
function ProfilePage({ isMobile }) {
    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Your Profile</h1>

            {/* Profile Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 md:p-8 text-white mb-6 md:mb-8">
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center text-4xl md:text-5xl">
                        👤
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-bold mb-2">{SAMPLE_DATA.customer.name}</h2>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 text-sm md:text-base">
                            <span>⭐ {SAMPLE_DATA.customer.tier} Tier</span>
                            <span>•</span>
                            <span>🏆 {SAMPLE_DATA.customer.points} Points</span>
                            <span>•</span>
                            <span>📅 Member since March 2024</span>
                        </div>
                    </div>
                    <button className="bg-white text-amber-600 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-gray-100 text-sm md:text-base">
                        Edit Profile
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                <StatCard title="Total Visits" value={SAMPLE_DATA.customer.visits} subtitle="All time" icon="calendar" isMobile={isMobile} />
                <StatCard title="Total Spent" value={`₹${SAMPLE_DATA.customer.spent.toLocaleString()}`} subtitle="Lifetime" icon="dollar" isMobile={isMobile} />
                <StatCard title="Points Earned" value="3,250" subtitle="All time" icon="award" isMobile={isMobile} />
                <StatCard title="Achievements" value="12" subtitle="Unlocked" icon="star" isMobile={isMobile} />
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                    <h2 className="text-lg md:text-xl font-semibold">Personal Information</h2>
                    <button className="text-amber-600 text-sm hover:underline">Edit</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                        <input 
                            type="text" 
                            value={SAMPLE_DATA.customer.name}
                            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg bg-gray-50 text-sm md:text-base"
                            readOnly
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                        <input 
                            type="email" 
                            value="rajesh.kumar@email.com"
                            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg bg-gray-50 text-sm md:text-base"
                            readOnly
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Phone Number</label>
                        <input 
                            type="tel" 
                            value="+91 98765 43210"
                            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg bg-gray-50 text-sm md:text-base"
                            readOnly
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Date of Birth</label>
                        <input 
                            type="date" 
                            value="1990-04-15"
                            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg bg-gray-50 text-sm md:text-base"
                            readOnly
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-600 mb-2">Address</label>
                        <input 
                            type="text" 
                            value="123 Park Street, Kolkata, West Bengal - 700016"
                            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg bg-gray-50 text-sm md:text-base"
                            readOnly
                        />
                    </div>
                </div>
            </div>

            {/* Loyalty Program Details */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Loyalty Program</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-gray-600">Current Tier</span>
                            <span className="text-lg font-bold text-amber-600">{SAMPLE_DATA.customer.tier}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                            <div className="bg-amber-500 h-3 rounded-full" style={{width: '40%'}}></div>
                        </div>
                        <div className="text-xs md:text-sm text-gray-600">
                            ₹{(25000 - SAMPLE_DATA.customer.spent).toLocaleString()} more to reach Kalakar tier
                        </div>
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-600 mb-3">Current Benefits</div>
                        <ul className="space-y-2 text-xs md:text-sm text-gray-600">
                            <li>• 5% discount on all purchases</li>
                            <li>• Early event access</li>
                            <li>• Priority seating</li>
                            <li>• Birthday special discount (10%)</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Communication Preferences */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Communication Preferences</h2>
                <div className="space-y-4">
                    {[
                        { label: 'Email Notifications', desc: 'Receive updates about events, offers, and news', checked: true },
                        { label: 'SMS Alerts', desc: 'Get booking confirmations and important updates', checked: true },
                        { label: 'Push Notifications', desc: 'Daily quiz reminders and point updates', checked: false },
                        { label: 'Marketing Communications', desc: 'Special offers and promotional content', checked: true },
                        { label: 'Event Reminders', desc: 'Reminders about upcoming events you registered for', checked: true }
                    ].map((pref, idx) => (
                        <div key={idx} className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                            <div className="flex-1">
                                <div className="font-medium text-sm md:text-base">{pref.label}</div>
                                <div className="text-xs md:text-sm text-gray-600">{pref.desc}</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" className="sr-only peer" defaultChecked={pref.checked} />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Privacy & Security */}
            <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Privacy & Security</h2>
                <div className="space-y-3">
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 text-sm md:text-base">
                        <div className="font-medium">Change Password</div>
                        <div className="text-xs md:text-sm text-gray-600">Update your account password</div>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 text-sm md:text-base">
                        <div className="font-medium">Connected Social Accounts</div>
                        <div className="text-xs md:text-sm text-gray-600">Manage linked social media accounts</div>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 text-sm md:text-base">
                        <div className="font-medium">Download My Data</div>
                        <div className="text-xs md:text-sm text-gray-600">Get a copy of your information</div>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-red-50 rounded-lg hover:bg-red-100 text-sm md:text-base">
                        <div className="font-medium text-red-600">Delete Account</div>
                        <div className="text-xs md:text-sm text-red-600">Permanently delete your account and data</div>
                    </button>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                <button className="flex-1 bg-amber-500 text-white py-3 md:py-4 rounded-lg hover:bg-amber-600 font-semibold text-sm md:text-base">
                    Save Changes
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-3 md:py-4 rounded-lg hover:bg-gray-200 font-semibold text-sm md:text-base">
                    Cancel
                </button>
            </div>
        </div>
    );
}