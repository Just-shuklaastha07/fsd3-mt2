function formatDate(value) {
    return new Date(value).toLocaleString();
}

export default function EventList({ events, loading, error, onDelete }) {
    return (
        <section className="panel">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">The campus calendar</p>
                    <h2>Events</h2>
                </div>
                <span className="count-pill">{events.length} total</span>
            </div>

            {loading && <p className="muted">Loading events…</p>}
            {error && <p className="feedback feedback-error" role="alert">{error}</p>}
            {!loading && !error && events.length === 0 && (
                <p className="empty-state">No events yet. Add the first event using the form.</p>
            )}
            {!loading && events.length > 0 && (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Event</th>
                                <th>Category</th>
                                <th>Venue</th>
                                <th>Date</th>
                                <th>Capacity</th>
                                <th><span className="visually-hidden">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(event => (
                                <tr key={event._id}>
                                    <td>
                                        <strong>{event.title}</strong>
                                        <span className="table-secondary">{event.description}</span>
                                    </td>
                                    <td><span className="category-pill">{event.category}</span></td>
                                    <td>{event.venue}</td>
                                    <td>{formatDate(event.eventDate)}</td>
                                    <td>{event.maxParticipants}</td>
                                    <td>
                                        <button
                                            className="button button-danger button-small"
                                            type="button"
                                            onClick={() => onDelete(event._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
