import { useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Registrations from './pages/Registrations';

function App() {
    const [activeSection, setActiveSection] = useState('dashboard');

    let page;
    switch (activeSection) {
        case 'events':
            page = <Events />;
            break;
        case 'registration':
            page = <Registrations view="form" />;
            break;
        case 'registrations':
            page = <Registrations view="list" />;
            break;
        default:
            page = <Dashboard onNavigate={setActiveSection} />;
    }

    return (
        <div className="app-shell">
            <Navbar activeSection={activeSection} onNavigate={setActiveSection} />
            <main className="main-content">{page}</main>
            <Footer />
        </div>
    );
}

export default App;
