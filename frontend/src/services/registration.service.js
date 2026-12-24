const configuredApiUrl = import.meta.env.VITE_API_URL;

if (!configuredApiUrl) {
    throw new Error('VITE_API_URL is not configured');
}

const API_BASE_URL = configuredApiUrl.replace(/\/+$/, '');

async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status})`);
    }

    return data;
}

export function getRegistrations() {
    return request('/registrations');
}

export function createRegistration(registrationData) {
    return request('/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationData)
    });
}
