import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { createRegistration } from '../services/registration.service';

const initialForm = {
    studentName: '',
    rollNumber: '',
    email: '',
    department: '',
    eventId: ''
};

export default function RegistrationForm() {
    const [events, setEvents] = useState([]);
    const [eventsLoading, setEventsLoading] = useState(true);
    const [formData, setFormData] = useState(initialForm);
    const [message, setMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let isActive = true;

        getEvents()
            .then(data => {
                if (isActive) setEvents(data);
            })
            .catch(error => {
                if (isActive) setMessage({ type: 'error', text: error.message });
            })
            .finally(() => {
                if (isActive) setEventsLoading(false);
            });

        return () => {
            isActive = false;
        };
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(current => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage(null);
        setSubmitting(true);

        try {
            await createRegistration(formData);
            setFormData(initialForm);
            setMessage({ type: 'success', text: 'Registration submitted successfully.' });
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="panel form-panel">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">Join a campus event</p>
                    <h2>Student registration</h2>
                </div>
            </div>
            <form className="form-grid" onSubmit={handleSubmit}>
                <label className="form-field">
                    <span>Student name</span>
                    <input name="studentName" value={formData.studentName} onChange={handleChange} required />
                </label>
                <label className="form-field">
                    <span>Roll number</span>
                    <input name="rollNumber" value={formData.rollNumber} onChange={handleChange} required />
                </label>
                <label className="form-field">
                    <span>Email</span>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label className="form-field">
                    <span>Department</span>
                    <input name="department" value={formData.department} onChange={handleChange} required />
                </label>
                <label className="form-field form-field-wide">
                    <span>Select event</span>
                    <select
                        name="eventId"
                        value={formData.eventId}
                        onChange={handleChange}
                        disabled={eventsLoading || events.length === 0}
                        required
                    >
                        <option value="">
                            {eventsLoading ? 'Loading events…' : 'Choose an event'}
                        </option>
                        {events.map(event => (
                            <option key={event._id} value={event._id}>
                                {event.title} — {event.category}
                            </option>
                        ))}
                    </select>
                    {!eventsLoading && events.length === 0 && (
                        <small className="field-note">There are no events available for registration yet.</small>
                    )}
                </label>
                <div className="form-actions form-field-wide">
                    <button
                        className="button button-primary"
                        type="submit"
                        disabled={submitting || eventsLoading || events.length === 0}
                    >
                        {submitting ? 'Submitting…' : 'Register student'}
                    </button>
                    {message && (
                        <p className={`feedback feedback-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
                            {message.text}
                        </p>
                    )}
                </div>
            </form>
        </section>
    );
}
