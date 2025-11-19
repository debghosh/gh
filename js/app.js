// ============================================
// The Golden Hues - Main App Component
// Main application logic and routing
// ============================================

// Main App Component
function App() {
    const [currentPortal, setCurrentPortal] = useState('landing');
    const [isMobile, setIsMobile] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        // Check if already authenticated
        const authStatus = sessionStorage.getItem('gh_authenticated');
        if (authStatus === 'true') {
            setIsAuthenticated(true);
        }
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleLogin = (code) => {
        if (code === ACCESS_CODE) {
            setIsAuthenticated(true);
            sessionStorage.setItem('gh_authenticated', 'true');
            setShowLoginModal(false);
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('gh_authenticated');
        setCurrentPortal('landing');
    };

    const portals = [
        { id: 'customer', name: 'Customer Portal', icon: 'user', color: 'bg-amber-500' },
        { id: 'admin', name: 'Admin Portal', icon: 'settings', color: 'bg-blue-500' },
        { id: 'performer', name: 'Performer Portal', icon: 'mic', color: 'bg-purple-500' },
        { id: 'staff', name: 'Staff Portal', icon: 'coffee', color: 'bg-green-500' },
        { id: 'curator', name: 'Curator Portal', icon: 'image', color: 'bg-pink-500' },
        { id: 'partner', name: 'Partner Portal', icon: 'handshake', color: 'bg-indigo-500' }
    ];

    // Show login modal if not authenticated
    if (!isAuthenticated) {
        return <LoginModal onLogin={handleLogin} />;
    }

    if (currentPortal === 'landing') {
        return <LandingPage portals={portals} onSelectPortal={setCurrentPortal} onLogout={handleLogout} />;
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

// Login Modal Component
function LoginModal({ onLogin }) {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        
        // Simulate slight delay for better UX
        setTimeout(() => {
            if (onLogin(code)) {
                setCode('');
            } else {
                setError('Invalid access code. Please try again.');
                setCode('');
            }
            setIsLoading(false);
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-md">
                <div className="text-center mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">The Golden Hues</h1>
                    <p className="text-lg text-gray-600">Sudhin Dasgupta Tribute Cafe</p>
                    <div className="mt-4 h-1 w-20 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto rounded-full"></div>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="accessCode" className="block text-sm font-medium text-gray-700 mb-2">
                            Access Code
                        </label>
                        <input
                            id="accessCode"
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value.toUpperCase())}
                            placeholder="Enter access code"
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 transition-colors text-center text-lg font-semibold tracking-wider"
                            required
                            autoFocus
                        />
                        {error && (
                            <p className="mt-2 text-sm text-red-600 text-center">{error}</p>
                        )}
                    </div>
                    
                    <button
                        type="submit"
                        disabled={isLoading || !code}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-lg font-semibold text-lg hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
                    >
                        {isLoading ? 'Verifying...' : 'Access Portal System'}
                    </button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-xs text-center text-gray-500">
                        🔒 Secure access • Contact administrator for access code
                    </p>
                </div>
            </div>
        </div>
    );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));
