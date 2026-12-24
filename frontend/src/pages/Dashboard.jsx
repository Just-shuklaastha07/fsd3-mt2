import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

export default function Dashboard({ onNavigate }) {
    const [totals, setTotals] = useState({ events: 0, registrations: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isActive = true;

        async function loadTotals() {
            try {
                const [events, registrations] = await Promise.all([
                    getEvents(),
                    getRegistrations()
                ]);
                if (isActive) {
                    setTotals({ events: events.length, registrations: registrations.length });
                }
            } catch (requestError) {
                if (isActive) setError(requestError.message);
            } finally {
                if (isActive) setLoading(false);
            }
        }

        loadTotals();
        return () => {
            isActive = false;
        };
    }, []);

    return (
        <div className="page-stack">
            <section className="welcome-panel">
                <div>
                    <p className="eyebrow">Campus activity overview</p>
                    <h1>Welcome to Campus Events</h1>
                    <p className="welcome-copy">
                        Organize upcoming events and make it easy for students to take part.
                    </p>
                </div>
                <button className="button button-light" type="button" onClick={() => onNavigate('events')}>
                    Manage events
                </button>
            </section>

            <section className="stats-grid" aria-label="Event statistics">
                <article className="stat-card">
                    <span className="stat-label">Total events</span>
                    <strong className="stat-value">{loading ? '—' : totals.events}</strong>
                    <span className="stat-hint">Events in the campus calendar</span>
                </article>
                <article className="stat-card">
                    <span className="stat-label">Total registrations</span>
                    <strong className="stat-value">{loading ? '—' : totals.registrations}</strong>
                    <span className="stat-hint">Student sign-ups across events</span>
                </article>
            </section>

            {error && <p className="feedback feedback-error" role="alert">{error}</p>}

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <p className="eyebrow">Quick links</p>
                        <h2>Get started</h2>
                    </div>
                </div>
                <div className="quick-links">
                    <button className="quick-link" type="button" onClick={() => onNavigate('events')}>
                        <span className="quick-link-number">01</span>
                        <span><strong>Create or manage an event</strong><small>Add event details or remove an event.</small></span>
                    </button>
                    <button className="quick-link" type="button" onClick={() => onNavigate('registration')}>
                        <span className="quick-link-number">02</span>
                        <span><strong>Register a student</strong><small>Choose an available event and submit student details.</small></span>
                    </button>
                    <button className="quick-link" type="button" onClick={() => onNavigate('registrations')}>
                        <span className="quick-link-number">03</span>
                        <span><strong>View registrations</strong><small>See students alongside their selected event.</small></span>
                    </button>
                </div>
            </section>
        </div>
    );
}
