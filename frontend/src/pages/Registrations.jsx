import { useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getRegistrations } from '../services/registration.service';

function RegistrationList() {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isActive = true;

        getRegistrations()
            .then(data => {
                if (isActive) setRegistrations(data);
            })
            .catch(requestError => {
                if (isActive) setError(requestError.message);
            })
            .finally(() => {
                if (isActive) setLoading(false);
            });

        return () => {
            isActive = false;
        };
    }, []);

    return (
        <div className="page-stack">
            <div className="page-heading">
                <p className="eyebrow">Student sign-ups</p>
                <h1>View registrations</h1>
                <p>Each registration includes the event selected by the student.</p>
            </div>
            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <p className="eyebrow">Registration records</p>
                        <h2>Students</h2>
                    </div>
                    <span className="count-pill">{registrations.length} total</span>
                </div>
                {loading && <p className="muted">Loading registrations…</p>}
                {error && <p className="feedback feedback-error" role="alert">{error}</p>}
                {!loading && !error && registrations.length === 0 && (
                    <p className="empty-state">No student registrations yet.</p>
                )}
                {!loading && registrations.length > 0 && (
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Roll number</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Selected event</th>
                                </tr>
                            </thead>
                            <tbody>
                                {registrations.map(registration => {
                                    const event = registration.eventId;
                                    return (
                                        <tr key={registration._id}>
                                            <td><strong>{registration.studentName}</strong></td>
                                            <td>{registration.rollNumber}</td>
                                            <td>{registration.email}</td>
                                            <td>{registration.department}</td>
                                            <td>
                                                {event ? (
                                                    <>
                                                        <strong>{event.title}</strong>
                                                        <span className="table-secondary">
                                                            {event.category} · {event.venue}
                                                        </span>
                                                    </>
                                                ) : 'Event no longer available'}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default function Registrations({ view = 'list' }) {
    return view === 'form' ? <RegistrationForm /> : <RegistrationList />;
}
