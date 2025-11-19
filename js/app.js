// ============================================
// The Golden Hues - Main App Component
// Main application logic and routing
// ============================================

// Main App Component
function App() {
    const [currentPortal, setCurrentPortal] = useState('landing');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const portals = [
        { id: 'customer', name: 'Customer Portal', icon: 'user', color: 'bg-amber-500' },
        { id: 'admin', name: 'Admin Portal', icon: 'settings', color: 'bg-blue-500' },
        { id: 'performer', name: 'Performer Portal', icon: 'mic', color: 'bg-purple-500' },
        { id: 'staff', name: 'Staff Portal', icon: 'coffee', color: 'bg-green-500' },
        { id: 'curator', name: 'Curator Portal', icon: 'image', color: 'bg-pink-500' },
        { id: 'partner', name: 'Partner Portal', icon: 'handshake', color: 'bg-indigo-500' }
    ];

    if (currentPortal === 'landing') {
        return <LandingPage portals={portals} onSelectPortal={setCurrentPortal} />;
    }

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Top Navigation Bar */}
            <div className="h-14 md:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 flex-shrink-0">
                <div className="flex items-center space-x-2 md:space-x-4">
                    <button 
                        onClick={() => setCurrentPortal('landing')} 
                        className="flex items-center space-x-2 hover:bg-gray-100 px-2 md:px-3 py-2 rounded-lg"
                    >
                        <Icon name="home" className="text-lg md:text-xl" />
                        <span className="font-semibold text-gray-700 text-sm md:text-base">The Golden Hues</span>
                    </button>
                    <span className="text-gray-400 hidden md:inline">→</span>
                    <span className="text-gray-600 text-xs md:text-base truncate max-w-[150px] md:max-w-none">
                        {portals.find(p => p.id === currentPortal)?.name}
                    </span>
                </div>
                <button 
                    onClick={() => setCurrentPortal('landing')} 
                    className="text-gray-600 hover:text-gray-900 text-sm md:text-base"
                >
                    <span className="text-xl">←</span> <span className="hidden md:inline">Back</span>
                </button>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                {currentPortal === 'customer' && <CustomerPortal isMobile={isMobile} />}
                {currentPortal === 'admin' && <AdminPortal isMobile={isMobile} />}
                {currentPortal === 'performer' && <PerformerPortal isMobile={isMobile} />}
                {currentPortal === 'staff' && <StaffPortal isMobile={isMobile} />}
                {currentPortal === 'curator' && <CuratorPortal isMobile={isMobile} />}
                {currentPortal === 'partner' && <PartnerPortal isMobile={isMobile} />}
            </div>
        </div>
    );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));
