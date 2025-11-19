// ============================================
// The Golden Hues - Common Components
// Shared components used across all portals
// ============================================

// Icon Component
const Icon = ({ name, className = "w-5 h-5" }) => {
    const icons = {
        home: "🏠", user: "👤", coffee: "☕", calendar: "📅", music: "🎵",
        star: "⭐", award: "🏆", book: "📚", camera: "📸", settings: "⚙️",
        users: "👥", dollar: "💰", package: "📦", chart: "📊", mic: "🎤",
        message: "💬", file: "📄", image: "🖼️", trending: "📈", clock: "🕒",
        menu: "☰", close: "✕", truck: "🚚", contract: "📝", handshake: "🤝"
    };
    return <span className={className}>{icons[name] || "•"}</span>;
};

// StatCard Component - Responsive
function StatCard({ title, value, subtitle, icon, isMobile }) {
    return (
        <div className="bg-white rounded-xl p-3 md:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="text-xs md:text-sm text-gray-600">{title}</div>
                <Icon name={icon} className={isMobile ? "text-base" : "text-lg"} />
            </div>
            <div className="text-xl md:text-3xl font-bold mb-1">{value}</div>
            <div className="text-xs md:text-sm text-gray-500">{subtitle}</div>
        </div>
    );
}

// ActivityItem Component
function ActivityItem({ item, points, date }) {
    return (
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <div>
                <div className="font-medium text-xs md:text-sm">{item}</div>
                <div className="text-[10px] md:text-xs text-gray-500">{date}</div>
            </div>
            <div className="text-amber-600 font-semibold text-xs md:text-sm">+{points} pts</div>
        </div>
    );
}

// BookingCard Component
function BookingCard({ space, date, time, duration }) {
    return (
        <div className="p-3 bg-gray-50 rounded-lg">
            <div className="font-medium text-sm md:text-base">{space}</div>
            <div className="text-xs md:text-sm text-gray-600">{date}, {time}</div>
            <div className="text-[10px] md:text-xs text-gray-500">{duration}</div>
        </div>
    );
}

// PlaceholderPage Component - Responsive
function PlaceholderPage({ title, description, isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8">{title}</h1>
            <div className="bg-white rounded-xl p-8 md:p-16 shadow-sm text-center">
                <div className="text-4xl md:text-6xl mb-4 md:mb-6">🎨</div>
                <p className="text-lg md:text-xl text-gray-600 mb-3 md:mb-4">{description}</p>
                <p className="text-sm md:text-base text-gray-500">Full interface would be displayed here</p>
            </div>
        </div>
    );
}

// Generic Portal Template - Responsive
function PortalTemplate({ name, color, tabs, isMobile }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const colorClasses = {
        purple: 'bg-purple-100 text-purple-900',
        green: 'bg-green-100 text-green-900',
        pink: 'bg-pink-100 text-pink-900',
        blue: 'bg-blue-100 text-blue-900'
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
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
                        <div className="text-sm text-gray-500">{name} Portal</div>
                        {isMobile && (
                            <button onClick={() => setSidebarOpen(false)} className="text-gray-500">
                                <Icon name="close" className="text-xl" />
                            </button>
                        )}
                    </div>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => handleTabClick(tab)}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg capitalize ${activeTab === tab ? colorClasses[color] : 'text-gray-hover:bg-gray-100'}`}
                            >
                                <Icon name={tab === 'dashboard' ? 'home' : tab.substring(0, 4)} />
                                <span className="font-medium">{tab}</span>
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
                        className={`fixed bottom-4 right-4 ${color.replace('100', '500')} text-white p-4 rounded-full shadow-lg z-30`}
                    >
                        <Icon name="menu" className="text-2xl" />
                    </button>
                )}
                
                <div className="p-4 md:p-8">
                    <PlaceholderPage title={`${name} ${activeTab}`} description={`${name} portal ${activeTab} interface`} isMobile={isMobile} />
                </div>
            </div>
        </div>
    );
}

// Landing Page Component
function LandingPage({ portals, onSelectPortal, onLogout }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 md:p-6">
            <div className="container mx-auto px-2 md:px-6 py-8 md:py-16">
                <div className="text-center mb-8 md:mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex-1"></div>
                        <div className="flex-1">
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-2 md:mb-4">The Golden Hues</h1>
                        </div>
                        <div className="flex-1 flex justify-end">
                            {onLogout && (
                                <button
                                    onClick={onLogout}
                                    className="text-sm md:text-base text-gray-600 hover:text-gray-900 underline"
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    </div>
                    <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-1 md:mb-2">Sudhin Dasgupta Tribute Cafe</p>
                    <p className="text-sm md:text-base lg:text-lg text-gray-500">Digital Portal System - Select Your Role</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
                    {portals.map(portal => (
                        <button
                            key={portal.id}
                            onClick={() => onSelectPortal(portal.id)}
                            className="portal-card bg-white rounded-2xl p-6 md:p-10 shadow-lg text-center"
                        >
                            <div className={`w-16 h-16 md:w-20 md:h-20 ${portal.color} rounded-full flex items-center justify-center text-3xl md:text-4xl mb-4 md:mb-6 mx-auto`}>
                                <Icon name={portal.icon} className="text-2xl md:text-3xl" />
                            </div>
                            <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 mb-2 md:mb-3">{portal.name}</h3>
                            <p className="text-sm md:text-base text-gray-600">Access your personalized dashboard</p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
