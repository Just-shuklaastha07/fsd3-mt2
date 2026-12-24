const sections = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'events', label: 'Manage events' },
    { id: 'registration', label: 'Student registration' },
    { id: 'registrations', label: 'View registrations' }
];

export default function Navbar({ activeSection, onNavigate }) {
    return (
        <header className="site-header">
            <div className="header-inner">
                <button
                    className="brand"
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    aria-label="Campus Events home"
                >
                    <span className="brand-mark">CE</span>
                    <span>Campus Events</span>
                </button>
                <nav className="nav-links" aria-label="Main navigation">
                    {sections.map(section => (
                        <button
                            className={`nav-link ${activeSection === section.id ? 'active' : ''}`}
                            type="button"
                            key={section.id}
                            aria-current={activeSection === section.id ? 'page' : undefined}
                            onClick={() => onNavigate(section.id)}
                        >
                            {section.label}
                        </button>
                    ))}
                </nav>
            </div>
        </header>
    );
}
