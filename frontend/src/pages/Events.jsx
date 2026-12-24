import { useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { deleteEvent, getEvents } from '../services/event.service';

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [notice, setNotice] = useState(null);

    useEffect(() => {
        let isActive = true;

        getEvents()
            .then(data => {
                if (isActive) setEvents(data);
            })
            .catch(error => {
                if (isActive) setLoadError(error.message);
            })
            .finally(() => {
                if (isActive) setLoading(false);
            });

        return () => {
            isActive = false;
        };
    }, []);

    function handleCreated(event) {
        setEvents(current => [event, ...current]);
    }

    async function handleDelete(eventId) {
        setNotice(null);
        try {
            await deleteEvent(eventId);
            setEvents(current => current.filter(event => event._id !== eventId));
            setNotice({ type: 'success', text: 'Event deleted successfully.' });
        } catch (error) {
            setNotice({ type: 'error', text: error.message });
        }
    }

    return (
        <div className="page-stack">
            <div className="page-heading">
                <p className="eyebrow">Event management</p>
                <h1>Manage campus events</h1>
                <p>Create, review, and remove events from the calendar.</p>
            </div>
            <EventForm onCreated={handleCreated} />
            {notice && (
                <p className={`feedback feedback-${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
                    {notice.text}
                </p>
            )}
            <EventList events={events} loading={loading} error={loadError} onDelete={handleDelete} />
        </div>
    );
}
