import { useState } from 'react';
import { createEvent } from '../services/event.service';

const initialForm = {
    title: '',
    description: '',
    category: '',
    venue: '',
    eventDate: '',
    maxParticipants: ''
};

export default function EventForm({ onCreated }) {
    const [formData, setFormData] = useState(initialForm);
    const [message, setMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(current => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage(null);
        setSubmitting(true);

        try {
            const createdEvent = await createEvent({
                ...formData,
                eventDate: new Date(formData.eventDate).toISOString(),
                maxParticipants: Number(formData.maxParticipants)
            });
            onCreated(createdEvent);
            setFormData(initialForm);
            setMessage({ type: 'success', text: 'Event added successfully.' });
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="panel">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">Create an event</p>
                    <h2>Add event</h2>
                </div>
            </div>
            <form className="form-grid" onSubmit={handleSubmit}>
                <label className="form-field">
                    <span>Event title</span>
                    <input name="title" value={formData.title} onChange={handleChange} required />
                </label>
                <label className="form-field">
                    <span>Category</span>
                    <select name="category" value={formData.category} onChange={handleChange} required>
                        <option value="">Choose a category</option>
                        <option value="Workshop">Workshop</option>
                        <option value="Seminar">Seminar</option>
                        <option value="Hackathon">Hackathon</option>
                        <option value="Competition">Competition</option>
                    </select>
                </label>
                <label className="form-field form-field-wide">
                    <span>Description</span>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        required
                    />
                </label>
                <label className="form-field">
                    <span>Venue</span>
                    <input name="venue" value={formData.venue} onChange={handleChange} required />
                </label>
                <label className="form-field">
                    <span>Date and time</span>
                    <input
                        name="eventDate"
                        type="datetime-local"
                        value={formData.eventDate}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label className="form-field">
                    <span>Maximum participants</span>
                    <input
                        name="maxParticipants"
                        type="number"
                        min="1"
                        value={formData.maxParticipants}
                        onChange={handleChange}
                        required
                    />
                </label>
                <div className="form-actions form-field-wide">
                    <button className="button button-primary" type="submit" disabled={submitting}>
                        {submitting ? 'Saving…' : 'Add event'}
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
