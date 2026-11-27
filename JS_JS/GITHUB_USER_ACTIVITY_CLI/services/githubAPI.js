
// Requesting GitHub API
export async function getEvents(user) {
    const res = await fetch(`https://api.github.com/users/${user}/events`);

    // Handle HTTP errors
    if (res.status === 404) {
        throw new Error(`User ${user} not found`);
    }

    if (res.status === 403) {
        throw new Error("GitHub API rate limit exceeded or access forbidden");
    }

    if (res.status >= 500) {
        throw new Error(`GitHub server error: ${res.status}`);
    }

    if (!res.ok) {
        throw new Error(`Unexpected API error: ${res.status}`);
    }

    // Parse JSON response
    const events = await res.json();

    // Handle empty events
    if (events.length === 0) {
        throw new Error(`No events found for user ${user}`);
    }

    return events;
}
